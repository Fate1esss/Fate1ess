"""ARCHA Mountain Project - Python backend.

Runs the shop site and gives the JSON API from README.md:
  - GET  /api/products            list products with prices and stock
  - GET  /api/products/<id>       one product
  - POST /api/users               create a user (guest checkout)
  - GET  /api/users?email=...     find a user by email
  - POST /api/register            register with password and log in
  - POST /api/login               log in with email and password
  - POST /api/logout              log out
  - GET  /api/me                  the logged-in user or null
  - POST /api/orders              create an order and check the stock
  - GET  /api/orders              list orders (admin only)
  - GET  /api/admin/users         list users (admin only)
  - PUT  /api/admin/products/<id> change price and stock (admin only)

The admin page is at /admin. The first start creates an admin account:
email admin@archa.kg, password admin123 (set ADMIN_EMAIL / ADMIN_PASSWORD
to change them).

The tables come from database/schema.sql. The first run also loads
database/seed.sql into the products table.
Start: python app.py  (uses SQLite file shop.db, created on first start)
"""

import os
import sqlite3
from datetime import date
from functools import wraps
from pathlib import Path

from flask import Flask, g, jsonify, request, send_from_directory, session
from werkzeug.exceptions import HTTPException
from werkzeug.security import check_password_hash, generate_password_hash

BASE_DIR = Path(__file__).resolve().parent
SQL_DIR = BASE_DIR / "database"
DB_PATH = Path(os.environ.get("SHOP_DB", BASE_DIR / "shop.db"))

app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY", "archa-dev-secret-change-me")


def connect():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def init_db():
    conn = connect()
    try:
        conn.executescript((SQL_DIR / "schema.sql").read_text(encoding="utf-8"))
        # Add the auth columns to a database made before registration existed.
        cols = {r["name"] for r in conn.execute("PRAGMA table_info(users)")}
        if "password_hash" not in cols:
            conn.execute("ALTER TABLE users ADD COLUMN password_hash TEXT")
        if "role" not in cols:
            conn.execute("ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'user'")
        if conn.execute("SELECT COUNT(*) FROM products").fetchone()[0] == 0:
            conn.executescript((SQL_DIR / "seed.sql").read_text(encoding="utf-8"))
        ensure_admin(conn)
        conn.commit()
    finally:
        conn.close()


def ensure_admin(conn):
    if conn.execute("SELECT 1 FROM users WHERE role = 'admin'").fetchone():
        return
    email = os.environ.get("ADMIN_EMAIL", "admin@archa.kg").strip().lower()
    password = os.environ.get("ADMIN_PASSWORD", "admin123")
    row = conn.execute("SELECT id FROM users WHERE email = ?", (email,)).fetchone()
    if row:
        conn.execute(
            "UPDATE users SET role = 'admin', password_hash = ? WHERE id = ?",
            (generate_password_hash(password), row["id"]),
        )
    else:
        conn.execute(
            "INSERT INTO users (full_name, email, phone, password_hash, role)"
            " VALUES (?, ?, ?, ?, 'admin')",
            ("Администратор", email, None, generate_password_hash(password)),
        )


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


def public_user(row):
    return {
        "id": row["id"],
        "full_name": row["full_name"],
        "email": row["email"],
        "phone": row["phone"],
        "role": row["role"],
    }


def current_user():
    uid = session.get("user_id")
    if not uid:
        return None
    return db().execute(
        "SELECT id, full_name, email, phone, role FROM users WHERE id = ?", (uid,)
    ).fetchone()


def admin_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        row = current_user()
        if row is None:
            return error(401, "Log in first")
        if row["role"] != "admin":
            return error(403, "Admin access only")
        return fn(*args, **kwargs)

    return wrapper

# ---------- Pages and static files ----------

@app.get("/")
def index():
    return send_from_directory(BASE_DIR, "index.html")


@app.get("/admin")
def admin_page():
    return send_from_directory(BASE_DIR, "admin.html")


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


@app.get("/api/users")
def find_user():
    email = (request.args.get("email") or "").strip().lower()
    if not email:
        return error(400, "email query parameter is required")
    row = db().execute(
        "SELECT id, full_name, email, phone FROM users WHERE email = ?", (email,)
    ).fetchone()
    if row is None:
        return error(404, "User not found")
    return jsonify(dict(row))


@app.post("/api/register")
def register():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return error(400, "Send a JSON object")

    full_name = data.get("full_name")
    email = data.get("email")
    phone = data.get("phone")
    password = data.get("password")

    if not isinstance(full_name, str) or len(full_name.strip()) < 2:
        return error(400, "full_name is required")
    if not isinstance(email, str) or "@" not in email:
        return error(400, "A valid email is required")
    if phone is not None and not isinstance(phone, str):
        return error(400, "phone must be text")
    if not isinstance(password, str) or len(password) < 6:
        return error(400, "Password must have 6 characters or more")

    email = email.strip().lower()
    conn = db()
    row = conn.execute(
        "SELECT id, password_hash FROM users WHERE email = ?", (email,)
    ).fetchone()
    if row is not None and row["password_hash"]:
        return error(409, "This email is already registered")

    if row is not None:
        # A guest checkout user with this email now gets a password.
        conn.execute(
            "UPDATE users SET full_name = ?, phone = ?, password_hash = ? WHERE id = ?",
            (full_name.strip(), phone or None, generate_password_hash(password), row["id"]),
        )
        uid = row["id"]
    else:
        cur = conn.execute(
            "INSERT INTO users (full_name, email, phone, password_hash, role)"
            " VALUES (?, ?, ?, ?, 'user')",
            (full_name.strip(), email, phone or None, generate_password_hash(password)),
        )
        uid = cur.lastrowid
    conn.commit()
    session["user_id"] = uid
    user = conn.execute(
        "SELECT id, full_name, email, phone, role FROM users WHERE id = ?", (uid,)
    ).fetchone()
    return jsonify(public_user(user)), 201


@app.post("/api/login")
def login():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return error(400, "Send a JSON object")

    email = data.get("email")
    password = data.get("password")
    if not isinstance(email, str) or not isinstance(password, str):
        return error(400, "email and password are required")

    row = db().execute(
        "SELECT id, full_name, email, phone, role, password_hash FROM users WHERE email = ?",
        (email.strip().lower(),),
    ).fetchone()
    if row is None or not row["password_hash"] or not check_password_hash(row["password_hash"], password):
        return error(401, "Wrong email or password")

    session["user_id"] = row["id"]
    return jsonify(public_user(row))


@app.post("/api/logout")
def logout():
    session.pop("user_id", None)
    return jsonify({"ok": True})


@app.get("/api/me")
def me():
    row = current_user()
    return jsonify({"user": public_user(row) if row else None})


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
@admin_required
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


@app.get("/api/admin/users")
@admin_required
def admin_users():
    rows = db().execute(
        "SELECT id, full_name, email, phone, role FROM users ORDER BY id"
    ).fetchall()
    return jsonify({"count": len(rows), "users": [dict(r) for r in rows]})


@app.put("/api/admin/products/<int:product_id>")
@admin_required
def admin_update_product(product_id):
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return error(400, "Send a JSON object")

    price = data.get("price")
    stock = data.get("stock")
    if not is_int(price) or price < 0:
        return error(400, "price must be an integer of 0 or more")
    if not is_int(stock) or stock < 0:
        return error(400, "stock must be an integer of 0 or more")

    conn = db()
    cur = conn.execute(
        "UPDATE products SET price = ?, stock = ? WHERE id = ?", (price, stock, product_id)
    )
    conn.commit()
    if cur.rowcount == 0:
        return error(404, "Product not found")
    row = conn.execute(
        "SELECT id, name, price, stock FROM products WHERE id = ?", (product_id,)
    ).fetchone()
    return jsonify(dict(row))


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
