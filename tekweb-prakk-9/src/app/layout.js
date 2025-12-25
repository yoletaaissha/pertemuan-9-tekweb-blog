"use client";

import "./globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function RootLayout({ children }) {
  const pathname = usePathname();

  const navLinkClass = (path) =>
    pathname === path
      ? "text-blue-600 font-semibold"
      : "text-gray-700 hover:text-blue-500";

  return (
    <html lang="id">
      <body className="bg-black">
        <nav className="bg-white px-6 py-4 shadow-md">
          <div className="max-w-4xl mx-auto flex gap-6">
            <Link href="/" className={navLinkClass("/")}>
              Home
            </Link>
            <Link href="/blog" className={navLinkClass("/blog")}>
              Blog
            </Link>
            <Link href="/about" className={navLinkClass("/about")}>
              About
            </Link>
          </div>
        </nav>

        <main>{children}</main>
      </body>
    </html>
  );
}
