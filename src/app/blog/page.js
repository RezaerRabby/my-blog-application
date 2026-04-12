"use client";

import { useEffect, useState } from "react";
import { postService } from "@/services/postService";
import PostCard from "@/components/PostCard";
import Link from "next/link";
export default function BlogPage() {
  const [posts, setPosts] = useState([]);

  //  Load Data
  useEffect(() => {
    const loadPosts = async () => {
      try {
        //  LocalStorage check
        const localData = localStorage.getItem("posts");

        if (localData) {
          const parsed = JSON.parse(localData);
          console.log("From LocalStorage:", parsed);
          setPosts(parsed);
        } else {
          const data = await postService.getPosts();
          console.log("From API:", data);

          setPosts(data.slice(0, 10));

          // Save to LocalStorage
          localStorage.setItem(
            "posts",
            JSON.stringify(data.slice(0, 10))
          );
        }
      } catch (err) {
        console.log("Error:", err);
      }
    };

    loadPosts();
  }, []);

  return (
       

<main className="min-h-screen bg-gray-50 p-6">

  {/* Center Container */}
  <div className="max-w-5xl mx-auto">

    {/* Header */}
    <div className="flex justify-between items-center mb-6">
      
      {/* Left */}
      <h1 className="text-xl md:text-2xl lg:text-3xl font-bold bg-gradient-to-r
       from-blue-600 to-purple-600 bg-clip-text text-transparent">
        Blog List
      </h1>

      {/* Right */}
      <Link
        href="/blog/create"
        className="bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700 transition"
      >
        + Create Post
      </Link>

    </div>

    {/* Posts Grid */}
    <div className="grid md:grid-cols-2 gap-6">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>

  </div>

</main>


  );
}

















