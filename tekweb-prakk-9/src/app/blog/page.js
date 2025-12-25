import Link from "next/link";
import { posts } from "@/data/post";

export const dynamic = "force-dynamic";

export default function BlogPage() {
  return (
    <div className="max-w-3xl mx-auto mt-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-white">
        Daftar Artikel
      </h1>

      {posts.map((post) => (
        <div
          key={post.slug}
          className="bg-white text-black p-6 rounded-lg shadow-md mb-6"
        >
          <h2 className="text-xl font-semibold mb-1">
            {post.title}
          </h2>

          {/* DATE */}
          <p className="text-gray-500 text-sm">
            {post.date}
          </p>

          <p className="text-gray-500 text-sm mb-2">
            ✍️ {post.author}
          </p>

          <p className="text-gray-700 mb-4">
            {post.excerpt}
          </p>

          <Link
            href={`/blog/${post.slug}`}
            className="text-blue-600 hover:underline font-medium"
          >
            Baca Selengkapnya →
          </Link>
        </div>
      ))}
    </div>
  );
}

