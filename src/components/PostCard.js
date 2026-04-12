


import Link from "next/link";

export default function PostCard({ post }) {
  return (
    <Link href={`/blog/${post.id}`}>
      <div className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition cursor-pointer">

        <h2 className="font-bold text-lg text-gray-800 mb-2">
          {post.title}
        </h2>

        <p className="text-sm text-gray-600 mb-4">
          {post.body}
        </p>

        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
          User: {post.userId}
        </span>

      </div>
    </Link>
  );
}










