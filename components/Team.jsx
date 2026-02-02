"use client";
import Image from "next/image";
import { FaTwitter, FaLinkedinIn, FaFacebookF } from "react-icons/fa";

import image1 from "../assets/image-01.webp";
import image2 from "../assets/image-02.webp";
import image3 from "../assets/image-03.webp";
import image4 from "../assets/image-04.webp";

const teamMembers = [
  { name: "Matheus Ferrero", role: "Marketing Expert", image: image1 },
  { name: "Eva Hudson", role: "Blockchain Developer", image: image2 },
  { name: "Jackie Sanders", role: "Creative Designer", image: image3 },
  { name: "Jackie Sanders", role: "SEO Expert", image: image4 },
];

export default function Team() {
  return (
    <section className="py-24 bg-white px-6 md:px-20 text-center">
      
      <p className="text-blue-600 font-semibold uppercase text-sm tracking-wider">
        OUR TEAM
      </p>

      <h2 className="text-3xl md:text-4xl font-bold mt-2">
        Meet our Team
      </h2>

      <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Nunc sed congue arcu, in dignissim quam condimentum vel.
      </p>

      <div className="grid md:grid-cols-4 gap-8 mt-16">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition p-6"
          >
            <div className="relative w-full h-48">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover rounded-lg"
              />
            </div>

            <h4 className="mt-6 font-semibold text-lg">
              {member.name}
            </h4>

            <p className="text-gray-500 text-sm">
              {member.role}
            </p>

            <div className="flex justify-center gap-4 mt-4 text-gray-400">
              <FaTwitter className="hover:text-blue-600 cursor-pointer" />
              <FaLinkedinIn className="hover:text-blue-600 cursor-pointer" />
              <FaFacebookF className="hover:text-blue-600 cursor-pointer" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
