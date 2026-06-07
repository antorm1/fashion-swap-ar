import { Link } from "react-router-dom";
import { Shirt, Recycle, Camera } from "lucide-react";
export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold">Sustainable Fashion Swap & AR Try-On</h1>
        <p className="text-slate-600 mt-3 text-lg">Swap clothes, preview in AR, and track carbon savings with every trade.</p>
        <div className="mt-8 flex gap-3">
          <Link to="/register" className="bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium">Join the swap</Link>
          <Link to="/browse" className="underline text-emerald-800">Browse listings</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-14">
          <div className="bg-white border rounded-2xl p-6"><Shirt className="h-8 w-8 text-emerald-700 mb-3" /><h3 className="text-lg font-semibold">Swap items</h3><p className="text-slate-600">Publish and find clothing in your neighborhood.</p></div>
          <div className="bg-white border rounded-2xl p-6"><Camera className="h-8 w-8 text-emerald-700 mb-3" /><h3 className="text-lg font-semibold">AR preview</h3><p className="text-slate-600">See how an item looks on you before a swap.</p></div>
          <div className="bg-white border rounded-2xl p-6"><Recycle className="h-8 w-8 text-emerald-700 mb-3" /><h3 className="text-lg font-semibold">Carbon savings</h3><p className="text-slate-600">Track the environmental impact of each trade.</p></div>
        </div>
      </div>
    </div>
  );
}
