function ProductList({ products, onEdit, onDelete }) {

    return (
        <div className="table-container">

            <table>

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Product Name</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {products.length === 0 ? (
                        <tr>
                            <td colSpan="5">
                                No products found
                            </td>
                        </tr>
                    ) : (

                        products.map((product) => (

                            <tr key={product.id}>

                                <td>{product.id}</td>

                                <td>{product.product_name}</td>

                                <td>₹{product.price}</td>

                                <td>{product.stock_quantity}</td>

                                <td>
                                    <button
                                        onClick={() => onEdit(product)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => onDelete(product.id)}
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>
    );
}

export default ProductList;