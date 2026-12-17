# My Shop: ARCHA Mountain Project

Student: Fate1ess

My shop sells: clothes, backpacks, bags and accessories for the mountains and the city. The shop is in Bishkek.

## 1. Backend

### What is a backend?

The backend is the part of the site that works on the server. Users do not see it. It stores data, checks the data, and sends answers to the page.

### What will the backend of my shop do? (3 things)

- Show the list of products with prices and show how many items are in stock.
- Save new orders: who made the order, what product and how many items.
- Check the stock before it confirms an order.

### What is a request? Example from my shop.

A request is a message that the browser sends to the backend. Example: a user clicks the "Order" button and the page sends a request: "Create an order for user 5, product 12, quantity 1."

### What is a response? Example from my shop.

A response is the answer from the backend to the page. Example: after the order request, the backend sends back: "Order 48 is saved." When a user opens the shop page, the response is the list of products.

### A user opens my shop page. What happens? (page → backend → database → backend → page)

1. Page: the browser opens `index.html` and runs the page code. The page needs the product list.
2. Backend: the page sends a request to the backend: "Give me all products."
3. Database: the backend asks the database: `SELECT name, price, stock FROM products;`
4. Backend: the database sends the rows back. The backend packs them into a response.
5. Page: the page gets the response and shows the product cards with names and prices.

## 2. Database

![My database](database.png)

### What does each table store?

- `users`: the people who buy in the shop. Each row is one customer: name, email and phone.
- `products`: the items that the shop sells. Each row is one product: name, price and stock (how many items are left). I added the column `stock` to `products`.
- `orders`: the purchases. Each row is one product that one user bought: which user, which product and how many.

### What is a primary key? Example from my tables.

A primary key is a column with a different number for every row. It helps to find one exact row. In my tables, `products.id` is the primary key of `products`. No two products have the same id. `users.id` and `orders.id` work the same way.

### How does the table orders connect users and products?

The table `orders` has two links (foreign keys). The column `user_id` points to `users.id` and shows who made the order. The column `product_id` points to `products.id` and shows what item the user bought. The column `quantity` shows how many items. So one row in `orders` connects one user with one product.
