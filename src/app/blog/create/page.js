"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreatePost() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newPost = {
      userId: 1,
      id: Date.now(), //  unique id
      title,
      body,
    };

    //  LocalStorage save
    const oldPosts = JSON.parse(localStorage.getItem("posts")) || [];
    const updatedPosts = [newPost, ...oldPosts];

    localStorage.setItem("posts", JSON.stringify(updatedPosts));

    console.log("New Post Created:", newPost);
    console.log("All Posts:", updatedPosts);

    //  redirect
    router.push("/blog");
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-lg">

        <h1 className="text-2xl font-bold mb-4 text-center">
          + Create New Post
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            placeholder="Enter title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-2 rounded"
            required
          />

          <textarea
            placeholder="Enter body..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full border p-2 rounded h-32"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Create Post
          </button>

        </form>
      </div>
    </main>
  );
}