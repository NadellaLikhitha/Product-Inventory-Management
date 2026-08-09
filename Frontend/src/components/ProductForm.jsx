import { useState } from "react";

function ProductForm({ onSave, editingProduct, onCancel }) {

    const [productName, setProductName] = useState(
        editingProduct ? editingProduct.product_name : ""
    );

    const [price, setPrice] = useState(
        editingProduct ? editingProduct.price : ""
    );

    const [stockQuantity, setStockQuantity] = useState(
        editingProduct ? editingProduct.stock_quantity : ""
    );

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!productName.trim()) {
            alert("Product name is required");
            return;
        }

        if (price <= 0) {
            alert("Price must be greater than 0");
            return;
        }

        if (stockQuantity < 0 || stockQuantity === "") {
            alert("Enter a valid stock quantity");
            return;
        }

        const product = {
            product_name: productName,
            price: Number(price),
            stock_quantity: Number(stockQuantity)
        };

        onSave(product);
    };

    return (
        <form onSubmit={handleSubmit} className="product-form">

            <input
                type="text"
                placeholder="Product Name"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
            />

            <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />

            <input
                type="number"
                placeholder="Stock Quantity"
                value={stockQuantity}
                onChange={(e) => setStockQuantity(e.target.value)}
            />

            <button type="submit">
                {editingProduct ? "Update Product" : "Add Product"}
            </button>

            {editingProduct && (
                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            )}

        </form>
    );
}

export default ProductForm;