import { useState, useEffect } from "react";
import ProductTable from "./ProductTable";

function ProductsFromAPI() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchProducts() {
    try {
      const response = await fetch("http://localhost:3000/api/products", {
        cache: "no-store"
      });
      if (!response.ok) {
        throw new Error("Unable to fetch products");
      }
      const data = await response.json();
      setProducts(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  function handleRefresh() {
    setLoading(true);
    fetchProducts();
  }

  return (
    <div className="container">
      <h1>Product Management System</h1>
      <p className="subtitle">Products loaded from the backend API</p>

      <button onClick={handleRefresh} disabled={loading}>
        {loading ? "Loading..." : "Refresh Data"}
      </button>

      {error && <p>Error: {error}</p>}

      {/* Refresh ke dauran table gayab nahi hoti */}
      {products.length > 0 ? (
        <ProductTable data={products} />
      ) : (
        loading && <p>Loading products...</p>
      )}
    </div>
  );
}

export default ProductsFromAPI;