CREATE DATABASE IF NOT EXISTS product_inventory;

USE product_inventory;

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    stock_quantity INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (product_name, price, stock_quantity)
VALUES
('Laptop', 55000.00, 10),
('Keyboard', 1200.00, 25),
('Mouse', 700.00, 30);