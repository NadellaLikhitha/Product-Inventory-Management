import { useEffect, useState } from "react";

import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

import {
    getProducts,
    searchProducts,
    addProduct,
    updateProduct,
    deleteProduct
} from "./services/productService";

import "./App.css";

function App() {

    const [products, setProducts] = useState([]);
    const [editingProduct, setEditingProduct] = useState(null);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const fetchProducts = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await getProducts();

            setProducts(response.data.data);

        } catch (error) {

            setError("Failed to load products");

        } finally {

            setLoading(false);

        }
    };


    useEffect(() => {
        fetchProducts();
    }, []);


    const handleSave = async (product) => {

        try {

            setLoading(true);
            setError("");

            if (editingProduct) {

                await updateProduct(
                    editingProduct.id,
                    product
                );

                setMessage("Product updated successfully");

                setEditingProduct(null);

            } else {

                await addProduct(product);

                setMessage("Product added successfully");

            }

            await fetchProducts();

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Something went wrong"
            );

        } finally {

            setLoading(false);

            setTimeout(() => {
                setMessage("");
            }, 3000);

        }
    };


    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            setLoading(true);

            await deleteProduct(id);

            setMessage("Product deleted successfully");

            await fetchProducts();

        } catch (error) {

            setError("Failed to delete product");

        } finally {

            setLoading(false);

            setTimeout(() => {
                setMessage("");
            }, 3000);

        }
    };


    const handleSearch = async () => {

        if (!search.trim()) {

            fetchProducts();

            return;
        }

        try {

            setLoading(true);

            const response = await searchProducts(search);

            setProducts(response.data.data);

        } catch (error) {

            setError("Search failed");

        } finally {

            setLoading(false);
        }
    };


    return (

        <div className="container">

            <h1>Product Inventory Management</h1>

            {message && (
                <div className="success">
                    {message}
                </div>
            )}

            {error && (
                <div className="error">
                    {error}
                </div>
            )}

            <ProductForm
                onSave={handleSave}
                editingProduct={editingProduct}
                onCancel={() => setEditingProduct(null)}
            />

            <div className="search-box">

                <input
                    type="text"
                    placeholder="Search product by name"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button onClick={handleSearch}>
                    Search
                </button>

                <button onClick={fetchProducts}>
                    Show All
                </button>

            </div>

            {loading && (
                <p className="loading">
                    Loading...
                </p>
            )}

            <ProductList
                products={products}
                onEdit={setEditingProduct}
                onDelete={handleDelete}
            />

        </div>
    );
}

export default App;