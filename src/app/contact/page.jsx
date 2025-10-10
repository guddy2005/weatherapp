"use client";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setStatus("✅ Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } else {
      setStatus("❌ Failed to send message. Try again later.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center  text-black/40 mt-10 ">
      <h1 className="text-5xl font-extrabold mb-6 text-blue-700">Contact Us</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white/20  shadow-lg rounded-2xl p-8 w-full max-w-md"
      >
        <div className="mb-4">
          <label className="block font-semibold mb-1">Name</label>
          <input
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2 focus:outline-blue-500"
          />
        </div>
        <div className="mb-4">
          <label className="block font-semibold mb-1">Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2 focus:outline-blue-500"
          />
        </div>
        <div className="mb-4">
          <label className="block font-semibold mb-1">Message</label>
          <textarea
            name="message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2 focus:outline-blue-500"
          ></textarea>
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-xl hover:bg-blue-700 transition"
        >
          Send
        </button>
        {status && <p className="mt-4 text-center">{status}</p>}
      </form>
    </div>
  );
}
