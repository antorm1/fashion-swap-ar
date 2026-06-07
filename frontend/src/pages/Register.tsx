import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../libs/api";
export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await api.post("/auth/register", { email, password, name }).catch(() => null as any);
    if (!res) return setError("Registration failed");
    localStorage.setItem("token", res.data.token);
    navigate("/browse");
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <form onSubmit={submit} className="bg-white p-6 rounded-2xl border w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold">Create account</h1>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="w-full rounded-lg border px-3 py-2" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded-lg border px-3 py-2" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" className="w-full rounded-lg border px-3 py-2" />
        <button className="w-full bg-emerald-700 text-white rounded-lg py-2">Create account</button>
        <p className="text-sm text-slate-600">Have an account? <Link to="/login" className="text-emerald-800 underline">Sign in</Link></p>
      </form>
    </div>
  );
}
