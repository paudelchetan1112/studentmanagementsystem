// app/ClientLayout.jsx (client component)
"use client";
import { useState } from "react";
import { SideLayout } from "./component/sidelayout";
import { Header } from "./component/header";

export default function ClientLayout({ children }) {

    const [active, setActive]=useState(0)
  return (
 <>
  {/* Sidebar fixed on the left */}
  <aside className="fixed top-0 left-0 h-screen w-64 bg-gray-200 shadow-md">
    <SideLayout active={active} setActive={setActive} />
  </aside>

  {/* Right side: header + content */}
  <div className="ml-64 flex-1 flex flex-col">
    {/* Sticky header */}
    <header className="sticky top-0 bg-white shadow  z-10">
      <Header active={active} />
    </header>

    {/* Main content */}
    <main className="flex-1 overflow-y-auto p-4">
      {children}
    </main>
  </div>
</>

  );
}