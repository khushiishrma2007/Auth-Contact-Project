import Navbar from "../components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center bg-gray-100">

      <div className="bg-white shadow-lg rounded-lg p-10 w-[400px] text-center">

        <h1 className="text-4xl font-bold mb-8">
          Auth & Contact Project
        </h1>

        <div className="flex flex-col gap-4">

          <Link href="/signup">
            <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg">
              Signup
            </button>
          </Link>

          <Link href="/login">
            <button className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg">
              Login
            </button>
          </Link>

          <Link href="/contact">
            <button className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg">
              Contact Us
            </button>
          </Link>

        </div>

      </div>

    </main>
  );
}