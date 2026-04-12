


// function SinglePost() {
//     return ( 
//         <>
//        <h1>Single Post</h1>
     
         
//         </>
//      );
//     }

// export default SinglePost;







"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { postService } from "@/services/postService";

export default function SinglePost() {
  const { id } = useParams();
  const router = useRouter();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPost = async () => {
      try {
        if (!id) {
          setLoading(false); // ✅ FIX THIS
          return;
        }

        const local = JSON.parse(localStorage.getItem("posts")) || [];

        const found = local.find(
          (p) => String(p.id) === String(id)
        );

        if (found) {
          setPost(found);
        } else {
          const data = await postService.getPost(id);
          setPost(data);
        }

      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false); // ✅ ALWAYS RUN
      }
    };

    loadPost();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!post) return <p>Post Not Found</p>;

  return (
    <div>
      <h1>{post.title}</h1>
    </div>
  );
}
