const db = require("../config/db");

exports.getProducts = (req, res) => {
    const sql = "SELECT * FROM products ORDER BY id DESC";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to fetch products"
            });
        }

        res.json({
            success: true,
            data: result
        });
    });
};


exports.searchProducts = (req, res) => {
    const name = req.query.name;

    if (!name) {
        return res.status(400).json({
            success: false,
            message: "Product name is required"
        });
    }

    const sql = "SELECT * FROM products WHERE product_name LIKE ?";

    db.query(sql, [`%${name}%`], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Search failed"
            });
        }

        res.json({
            success: true,
            data: result
        });
    });
};


exports.addProduct = (req, res) => {
    const { product_name, price, stock_quantity } = req.body;

    if (!product_name || price === undefined || stock_quantity === undefined) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    if (Number(price) <= 0) {
        return res.status(400).json({
            success: false,
            message: "Price must be greater than 0"
        });
    }

    if (Number(stock_quantity) < 0) {
        return res.status(400).json({
            success: false,
            message: "Stock quantity cannot be negative"
        });
    }

    const sql = `
        INSERT INTO products 
        (product_name, price, stock_quantity)
        VALUES (?, ?, ?)
    `;

    db.query(
        sql,
        [product_name.trim(), price, stock_quantity],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Failed to add product"
                });
            }

            res.status(201).json({
                success: true,
                message: "Product added successfully",
                id: result.insertId
            });
        }
    );
};


exports.updateProduct = (req, res) => {
    const id = req.params.id;
    const { product_name, price, stock_quantity } = req.body;

    if (!product_name || price === undefined || stock_quantity === undefined) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    if (Number(price) <= 0) {
        return res.status(400).json({
            success: false,
            message: "Price must be greater than 0"
        });
    }

    if (Number(stock_quantity) < 0) {
        return res.status(400).json({
            success: false,
            message: "Stock quantity cannot be negative"
        });
    }

    const sql = `
        UPDATE products
        SET product_name = ?, price = ?, stock_quantity = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [product_name.trim(), price, stock_quantity, id],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Failed to update product"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Product not found"
                });
            }

            res.json({
                success: true,
                message: "Product updated successfully"
            });
        }
    );
};


exports.deleteProduct = (req, res) => {
    const id = req.params.id;

    const sql = "DELETE FROM products WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to delete product"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.json({
            success: true,
            message: "Product deleted successfully"
        });
    });
};