"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">

      <div className="max-w-6xl mx-auto flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          Auth Project
        </h1>

        <div className="flex gap-5">

          <Link href="/">Home</Link>

          <Link href="/signup">Signup</Link>

          <Link href="/login">Login</Link>

          <Link href="/contact">Contact</Link>

        </div>

      </div>

    </nav>
  );
}