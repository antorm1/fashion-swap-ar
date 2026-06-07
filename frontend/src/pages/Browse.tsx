import { useEffect, useState } from "react";
import api from "../libs/api";
import { Leaf } from "lucide-react";
export default function Browse() {
  const [listings, setListings] = useState<any[]>([]);
  useEffect(() => { api.get("/listings").then((res) => setListings(res.data)).catch(() => {}); }, []);
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="font-bold text-emerald-800">FashionSwap AR</div>
          <div className="text-sm"><a href="/list" className="text-emerald-700">List an item</a></div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-10 space-y-6">
        <h1 className="text-3xl font-bold">Browse swaps near you</h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {listings.map((l) => (
            <div key={l.id} className="bg-white border rounded-xl p-4 space-y-2">
              <p className="font-medium">{l.title}</p>
              <p className="text-sm text-slate-500">{l.category} · {l.size || "Any size"}</p>
              <div className="flex items-center gap-1 text-xs text-emerald-700"><Leaf className="h-3 w-3" />{l.carbonSavedKg.toFixed(1)} kg saved</div>
            </div>
          ))}
          {listings.length === 0 && <div className="text-slate-500">No listings yet. Be the first to list.</div>}
        </div>
      </div>
    </div>
  );
}
