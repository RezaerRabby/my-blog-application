


// function SinglePost() {
//     return ( 
//         <>
//        <h1>Single Post</h1>
     
         
//         </>
//      );
//     }

// export default SinglePost;








"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { postService } from "@/services/postService";

export default function SinglePost() {
  const params = useParams();
  const router = useRouter();

  const id = params?.Id;

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  //  UPDATE FORM STATE
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  // ================= LOAD POST =================
  useEffect(() => {
    if (!id) return;

    const loadPost = async () => {
      try {
        const local = JSON.parse(localStorage.getItem("posts")) || [];

        const found = local.find((p) => String(p.id) === String(id));

        if (found) {
          setPost(found);
        } else {
          const data = await postService.getPost(id);
          setPost(data);
        }
      } catch (err) {
        console.log("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [id]);

  // ================= DELETE =================
  const handleDelete = () => {
    const local = JSON.parse(localStorage.getItem("posts")) || [];

    const updated = local.filter((p) => String(p.id) !== String(id));

    localStorage.setItem("posts", JSON.stringify(updated));

    console.log("🗑️ Deleted Post ID:", id);
    console.log("Updated LocalStorage:", updated);

    router.push("/blog");
  };

  // ================= OPEN UPDATE FORM =================
  const openUpdateForm = () => {
    setTitle(post.title);
    setBody(post.body);
    setIsEditing(true);
  };

  // ================= SAVE UPDATE =================
  const handleSaveUpdate = () => {
    const local = JSON.parse(localStorage.getItem("posts")) || [];

    const updated = local.map((p) =>
      String(p.id) === String(id)
        ? { ...p, title, body }
        : p
    );

    localStorage.setItem("posts", JSON.stringify(updated));

    setPost({ ...post, title, body });
    setIsEditing(false);

    console.log(" Updated Post:", { id, title, body });
    console.log("Updated LocalStorage:", updated);
  };

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  // ================= NOT FOUND =================
  if (!post) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p>Post Not Found</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">

        {/* Back */}
        <button
          onClick={() => router.push("/blog")}
          className="text-blue-600 mb-4"
        >
          ← Back
        </button>

        {/* ================= VIEW MODE ================= */}
        {!isEditing && (
          <>
            <h1 className="text-2xl font-bold mb-4">
              {post.title}
            </h1>

            <p className="text-gray-600 mb-6">
              {post.body}
            </p>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={openUpdateForm}
                className="bg-yellow-500 text-white px-4 py-2 rounded"
              >
                Update
              </button>

              <button
                onClick={handleDelete}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </div>
          </>
        )}

        {/* ================= EDIT FORM ================= */}
        {isEditing && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Update Post</h2>

            <input
              className="w-full border p-2 rounded"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
            />

            <textarea
              className="w-full border p-2 rounded"
              rows="5"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Body"
            />

            <div className="flex gap-3">
              <button
                onClick={handleSaveUpdate}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Save
              </button>

              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* ID */}
        <p className="mt-4 text-sm text-gray-400">
          Post ID: #{post.id}
        </p>

      </div>
    </main>
  );
}


