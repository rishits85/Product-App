import { useEffect, useState } from "react";
import { api } from "./api";
import "./App.css";

type Product = {
  id: number;
  name: string;
};

type ApiError = {
  error: string;
};

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [deletingId, setDeletingId] = useState<number | null>(null);

  async function loadProducts() {
    setError("");
    const res = await api.get<Product[]>("/products");
    setProducts(res.data);
  }

  useEffect(() => {
    loadProducts().catch((e) => {
      const msg = (e?.response?.data as ApiError | undefined)?.error;
      setError(msg || "Failed to load products");
    });
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const trimmed = name.trim();
    if (!trimmed) {
      setError("Name is required");
      return;
    }

    try {
      setLoading(true);
      await api.post("/products", { name: trimmed });
      setName("");
      await loadProducts();
    } catch (e: any) {
      const msg = (e?.response?.data as ApiError | undefined)?.error;
      setError(msg || "Failed to create product");
    } finally {
      setLoading(false);
    }
  }

   async function onDelete(id: number) {
    setError("");
    try {
      setDeletingId(id);
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (e: any) {
      const msg = (e?.response?.data as ApiError | undefined)?.error;
      setError(msg || "Failed to delete product");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="page">
      <div className="app-container">
        <h1>Products</h1>

        <form className="product-form" onSubmit={onSubmit}>
          <input
            className="product-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="New product name"
          />
          <button className="product-button" disabled={loading}>
            {loading ? "Creating..." : "Create"}
          </button>
        </form>

        {error && <div className="error">{error}</div>}

        <div className="product-list">
          {products.length === 0 ? (
            <div>No products yet.</div>
          ) : (
            <ul>
              {products.map((p) => (
                <li key={p.id} className="list-item">
                  <span className="product-name">{p.name}</span>
                  <button
                    className="delete-button"
                    onClick={() => onDelete(p.id)}
                    disabled={deletingId === p.id}
                  >
                  {deletingId === p.id ? "Deleting..." : "Delete"}
                </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
