"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";

import blog1 from "../assets/blog1.png";
import blog2 from "../assets/blog2.jpg";
import blog3 from "../assets/blog3.webp";

const blogs = [
  {
    id: 1,
    title: "Laboris nisi aliquip dum exylium como cons.",
    image: blog1,
    author: "Juhan Ahmed",
    date: "Aug 21 2024",
  },
  {
    id: 2,
    title: "Expones as materie br mate insited building",
    image: blog2,
    author: "Juhan Ahmed",
    date: "Aug 21 2024",
  },
  {
    id: 3,
    title: "Quis nostrud exercitation ullam laboris nisi aliquip",
    image: blog3,
    author: "Juhan Ahmed",
    date: "Aug 21 2024",
  },
];

export default function BlogSection() {
  const router = useRouter();

  return (
    <section id="blog" className="py-24 px-6 md:px-20 bg-blue-50 text-center">

      <p className="text-blue-600 font-semibold uppercase text-sm tracking-wider">
        LATEST NEWS
      </p>

      <h2 className="text-3xl md:text-4xl font-bold mt-2">
        Recent News & Blogs
      </h2>

      <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mt-16 text-left">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >
            <div className="relative h-52">
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-6">
              <div className="text-sm text-gray-500 flex gap-4 mb-3">
                <span>{blog.author}</span>
                <span>{blog.date}</span>
              </div>

              <h3 className="font-semibold text-lg mb-4">
                {blog.title}
              </h3>

              <button
                onClick={() => router.push(`/blog/${blog.id}`)}
                className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm"
              >
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
