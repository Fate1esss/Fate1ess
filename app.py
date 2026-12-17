"""ARCHA Mountain Project - Python backend.

Runs the shop site and gives the JSON API from README.md:
  - GET  /api/products            list products with prices and stock
  - GET  /api/products/<id>       one product
  - POST /api/users               create a user
  - POST /api/orders              create an order and check the stock
  - GET  /api/orders              list orders

Start: python app.py  (uses SQLite file shop.db, created on first start)
"""

import os
import sqlite3
from datetime import date
from pathlib import Path

from flask import Flask, g, jsonify, request, send_from_directory
from werkzeug.exceptions import HTTPException

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = Path(os.environ.get("SHOP_DB", BASE_DIR / "shop.db"))

app = Flask(__name__)

# Products match the catalog in js/main.js.
SEED_PRODUCTS = [
    ("Пуховик «Хан-Тенгри»", 14900, 6),
    ("Рюкзак «Сон-Куль 28L»", 8400, 12),
    ("Шапка «Нарын»", 2300, 25),
    ("Кеды «Ош»", 7900, 10),
    ("Бомбер «Ала-Арча»", 11900, 8),
    ("Кепка «Каракол»", 2900, 20),
    ("Флис «Суусамыр»", 4450, 15),
    ("Бутылка «Иссык-Куль 1L»", 1900, 30),
    ("Шорты «Чон-Кемин»", 4600, 14),
    ("Слинг «Боом»", 3800, 18),
    ("Дафл «Кочкор 40L»", 6900, 9),
    ("Рюкзак «Чаткал 22L»", 5920, 11),
    ("Сумка «Талас»", 3430, 7),
    ("Часы «Победа»", 9900, 4),
]

SCHEMA = """
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    phone TEXT
);

CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    stock INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id),
    product_id INTEGER NOT NULL REFERENCES products(id),
    quantity INTEGER NOT NULL,
    ordered_at TEXT NOT NULL
);
"""


def connect():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def init_db():
    conn = connect()
    try:
        conn.executescript(SCHEMA)
        if conn.execute("SELECT COUNT(*) FROM products").fetchone()[0] == 0:
            conn.executemany(
                "INSERT INTO products (name, price, stock) VALUES (?, ?, ?)",
                SEED_PRODUCTS,
            )
        conn.commit()
    finally:
        conn.close()


def db():
    if "db" not in g:
        g.db = connect()
    return g.db


@app.teardown_appcontext
def close_db(_exc):
    conn = g.pop("db", None)
    if conn is not None:
        conn.close()


def error(status, message):
    return jsonify({"error": message}), status


def is_int(value):
    return isinstance(value, int) and not isinstance(value, bool)


# ---------- Pages and static files ----------

@app.get("/")
def index():
    return send_from_directory(BASE_DIR, "index.html")


@app.get("/css/<path:filename>")
def css_files(filename):
    return send_from_directory(BASE_DIR / "css", filename)


@app.get("/js/<path:filename>")
def js_files(filename):
    return send_from_directory(BASE_DIR / "js", filename)


@app.get("/img/<path:filename>")
def img_files(filename):
    return send_from_directory(BASE_DIR / "img", filename)


# ---------- API ----------

@app.get("/api/products")
def list_products():
    rows = db().execute("SELECT id, name, price, stock FROM products ORDER BY id").fetchall()
    return jsonify({"count": len(rows), "products": [dict(r) for r in rows]})


@app.get("/api/products/<int:product_id>")
def get_product(product_id):
    row = db().execute(
        "SELECT id, name, price, stock FROM products WHERE id = ?", (product_id,)
    ).fetchone()
    if row is None:
        return error(404, "Product not found")
    return jsonify(dict(row))


@app.post("/api/users")
def create_user():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return error(400, "Send a JSON object")

    full_name = data.get("full_name")
    email = data.get("email")
    phone = data.get("phone")

    if not isinstance(full_name, str) or not full_name.strip():
        return error(400, "full_name is required")
    if not isinstance(email, str) or "@" not in email:
        return error(400, "A valid email is required")
    if phone is not None and not isinstance(phone, str):
        return error(400, "phone must be text")

    conn = db()
    try:
        cur = conn.execute(
            "INSERT INTO users (full_name, email, phone) VALUES (?, ?, ?)",
            (full_name.strip(), email.strip().lower(), phone),
        )
        conn.commit()
    except sqlite3.IntegrityError:
        return error(409, "A user with this email already exists")

    user = conn.execute(
        "SELECT id, full_name, email, phone FROM users WHERE id = ?", (cur.lastrowid,)
    ).fetchone()
    return jsonify(dict(user)), 201


@app.post("/api/orders")
def create_order():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return error(400, "Send a JSON object")

    user_id = data.get("user_id")
    product_id = data.get("product_id")
    quantity = data.get("quantity")

    if not is_int(user_id) or not is_int(product_id) or not is_int(quantity):
        return error(400, "user_id, product_id and quantity must be integers")
    if quantity < 1:
        return error(400, "quantity must be 1 or more")

    conn = db()
    try:
        conn.execute("BEGIN IMMEDIATE")

        user = conn.execute("SELECT id FROM users WHERE id = ?", (user_id,)).fetchone()
        if user is None:
            conn.rollback()
            return error(404, "User not found")

        product = conn.execute(
            "SELECT id, name, price, stock FROM products WHERE id = ?", (product_id,)
        ).fetchone()
        if product is None:
            conn.rollback()
            return error(404, "Product not found")

        if product["stock"] < quantity:
            conn.rollback()
            return error(
                409,
                f"Not enough stock for '{product['name']}': {product['stock']} left",
            )

        conn.execute(
            "UPDATE products SET stock = stock - ? WHERE id = ?", (quantity, product_id)
        )
        ordered_at = date.today().isoformat()
        cur = conn.execute(
            "INSERT INTO orders (user_id, product_id, quantity, ordered_at) VALUES (?, ?, ?, ?)",
            (user_id, product_id, quantity, ordered_at),
        )
        conn.commit()
    except Exception:
        conn.rollback()
        raise

    order = conn.execute(
        "SELECT id, user_id, product_id, quantity, ordered_at FROM orders WHERE id = ?",
        (cur.lastrowid,),
    ).fetchone()
    result = dict(order)
    result["stock_left"] = product["stock"] - quantity
    result["total_price"] = product["price"] * quantity
    return jsonify(result), 201


@app.get("/api/orders")
def list_orders():
    rows = db().execute(
        """
        SELECT o.id, o.user_id, u.full_name AS user_name,
               o.product_id, p.name AS product_name, p.price AS product_price,
               o.quantity, o.ordered_at
        FROM orders o
        JOIN users u ON u.id = o.user_id
        JOIN products p ON p.id = o.product_id
        ORDER BY o.id
        """
    ).fetchall()
    return jsonify({"count": len(rows), "orders": [dict(r) for r in rows]})


@app.errorhandler(HTTPException)
def http_error(e):
    if request.path.startswith("/api/"):
        return error(e.code, e.description)
    return e


init_db()

if __name__ == "__main__":
    app.run(
        host=os.environ.get("HOST", "0.0.0.0"),
        port=int(os.environ.get("PORT", "5000")),
        debug=False,
    )
