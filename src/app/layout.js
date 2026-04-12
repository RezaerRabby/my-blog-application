


import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "My Blog App",
  description: "Blog project",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning={true}
        className="min-h-full flex flex-col"
      >
        
        {/* Navbar */}
        <ul className="flex justify-center gap-4 p-4 bg-gray-100">
          <li>
            <Link
              href="/"
              className="bg-orange-500 px-4 py-2 rounded-lg text-white"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              href="/blog"
              className="bg-amber-500 px-4 py-2 rounded-lg text-white"
            >
              Blog
            </Link>
          </li>
        </ul>

        {/* Page Content */}
        {children}

      </body>
    </html>
  );
}