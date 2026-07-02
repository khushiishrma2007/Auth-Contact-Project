"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {

  const router = useRouter();

  const logout = () => {

    localStorage.removeItem("token");

    alert("Logged Out Successfully");

    router.push("/");

  };

  return (

    <button
      onClick={logout}
      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
    >
      Logout
    </button>

  );

}