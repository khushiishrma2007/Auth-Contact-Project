"use client";

import Navbar from "../../components/Navbar";
import { useState } from "react";
import API from "../../services/api";
import Link from "next/link";

export default function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await API.post(
        "/contact",
        formData
      );

      alert(response.data.message);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (error) {

      alert(
        error.response?.data?.message || "Something went wrong"
      );

    }

  };

  return (

    <main className="min-h-screen flex justify-center items-center bg-gray-100">

      <div className="bg-white p-8 rounded-lg shadow-lg w-[450px]">

        <h1 className="text-3xl font-bold text-center mb-6">
          Contact Us
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Enter Subject"
            value={formData.subject}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <textarea
            name="message"
            placeholder="Enter Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <button
            className="bg-purple-600 text-white p-3 rounded hover:bg-purple-700"
          >
            Send Message
          </button>

        </form>

        <p className="text-center mt-5">

          Back to

          <Link
            href="/"
            className="text-blue-600 ml-2"
          >
            Home
          </Link>

        </p>

      </div>

    </main>

  );

}