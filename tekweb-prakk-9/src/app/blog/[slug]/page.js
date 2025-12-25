import { posts } from "@/data/post";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function BlogDetail({ params }) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    return (
      <div className="mt-10 text-center text-red-500">
        Artikel tidak ditemukan
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 px-4">
      <article className="bg-white text-black p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-2">
          {post.title}
        </h1>

        {/* AUTHOR & DATE */}
        <p className="text-gray-500 text-sm mb-6">
          ✍️ {post.author} • {post.date}
        </p>

        <p className="text-gray-700 leading-relaxed mb-8">
          {post.content}
        </p>

        <Link
          href="/blog"
          className="text-blue-600 hover:underline font-medium"
        >
          ← Kembali ke Blog
        </Link>
      </article>
    </div>
  );
}

