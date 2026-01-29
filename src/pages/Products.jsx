import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../redux/slices/productSlice";

const Products = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.products);

  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [search, setSearch] = useState("");

  // form fields
  const [title, setTitle] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const resetForm = () => {
    setTitle("");
    setBrand("");
    setCategory("");
    setPrice("");
    setStock("");
    setDescription("");
    setEditItem(null);
    setShowForm(false);
  };

  const handleEdit = (product) => {
    setEditItem(product);
    setTitle(product.title);
    setBrand(product.brand || "");
    setCategory(product.category);
    setPrice(product.price);
    setStock(product.stock);
    setDescription(product.description || "");
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure?")) {
      dispatch(deleteProduct(id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const productData = {
      title,
      brand,
      category,
      price: Number(price),
      stock: Number(stock),
      description,
    };

    if (editItem) {
      dispatch(updateProduct({ id: editItem.id, product: productData }));
    } else {
      dispatch(addProduct(productData));
    }
    resetForm();
  };

  // filter products by search
  const filteredProducts = items.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="products-container">
      <div className="products-top">
        <h2>Products ({items.length} total)</h2>
        <div>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: "8px", marginRight: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
          />
          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="add-btn"
          >
            + Add Product
          </button>
        </div>
      </div>

      {/* add/edit form */}
      {showForm && (
        <div className="form-box">
          <h3>{editItem ? "Edit Product" : "Add Product"}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="input-group">
                <label>Title</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
              </div>
              <div className="input-group">
                <label>Brand</label>
                <input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} />
              </div>
              <div className="input-group">
                <label>Category</label>
                <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} required />
              </div>
              <div className="input-group">
                <label>Price</label>
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
              </div>
              <div className="input-group">
                <label>Stock</label>
                <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} required />
              </div>
              <div className="input-group">
                <label>Description</label>
                <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} />
              </div>
            </div>
            <div style={{ marginTop: "10px" }}>
              <button type="submit">{editItem ? "Update" : "Add"}</button>
              <button type="button" onClick={resetForm} style={{ marginLeft: "10px", background: "#888" }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {loading && <p>Loading...</p>}
      {error && <p className="error-text">{error}</p>}

      {/* product table */}
      {!loading && (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Brand</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.title}</td>
                  <td>{product.brand || "-"}</td>
                  <td>{product.category}</td>
                  <td>${product.price}</td>
                  <td>{product.stock}</td>
                  <td>{product.rating}</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(product)}>Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete(product.id)}>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={{ textAlign: "center" }}>No products found</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Products;
