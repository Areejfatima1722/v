"use client";
import { useState } from "react";

type PageType = "home" | "stats" | "reports" | "about" | "contact";

export default function Page(){
  const [page,setPage]=useState<PageType>("home");

  return(
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">
      <nav className="flex justify-between p-4 bg-gray-800">
        <h1>Dashboard</h1>
        <div className="flex gap-4">
          {(["home","stats","reports","about","contact"] as PageType[]).map(p=>(
            <button key={p} onClick={()=>setPage(p)}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6 grid md:grid-cols-3 gap-4">
        {page==="stats" && [100,200,300].map((n,i)=>(
          <div key={i} className="bg-white text-black p-4 rounded">
            Users: {n}
          </div>
        ))}
      </div>

      <footer className="mt-auto p-4 bg-gray-800 text-center">© 2026</footer>
    </div>
  );
}