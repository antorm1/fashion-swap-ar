import { useState } from "react";
import api from "../libs/api";
import { useNavigate } from "react-router-dom";
export default function List() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("clothing");
  const [size, setSize] = useState("");
  const navigate = useNavigate();
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post("/listings", { title, category, size });
    navigate("/browse");
  };
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-6">List an item</h1>
        <form onSubmit={submit} className="bg-white border rounded-xl p-6 space-y-4">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full rounded-lg border px-3 py-2" />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-lg border px-3 py-2">
            <option value="clothing">Clothing</option>
            <option value="shoes">Shoes</option>
            <option value="accessories">Accessories</option>
          </select>
          <input value={size} onChange={(e) => setSize(e.target.value)} placeholder="Size" className="w-full rounded-lg border px-3 py-2" />
          <button className="bg-emerald-700 text-white px-4 py-2 rounded-lg">Publish</button>
        </form>
      </div>
    </div>
  );
}
