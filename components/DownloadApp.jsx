"use client";
import Image from "next/image";
import phone from "../assets/app-image.webp";
import { FaApple, FaGooglePlay } from "react-icons/fa";

export default function DownloadApp() {
  return (
    <section className="py-24 px-6 md:px-20 bg-white">
      <div className="grid md:grid-cols-2 items-center gap-16">

        {/* LEFT CONTENT */}
        <div>
          <p className="text-blue-600 font-semibold uppercase text-sm tracking-wider">
            DOWNLOAD OUR APP
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-4">
            The choice is yours,
            <br /> we've got you covered
          </h2>

          <p className="text-gray-500 mt-6 max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Fusce tristique elit vel placerat, lorem ipsum lacinia orci.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-8 flex-wrap">

            <a
              href="https://www.apple.com/app-store/"
              target="_blank"
              className="flex items-center gap-3 bg-blue-600 text-white px-6 py-3 rounded-full shadow-md hover:shadow-lg transition"
            >
              <FaApple size={20} />
              App Store
            </a>

            <a
              href="https://play.google.com/store"
              target="_blank"
              className="flex items-center gap-3 border border-gray-300 px-6 py-3 rounded-full hover:bg-gray-100 transition"
            >
              <FaGooglePlay size={20} />
              Play Store
            </a>

          </div>
        </div>

        {/* RIGHT PHONE IMAGE */}
        <div className="relative flex justify-center">
          <Image
            src={phone}
            alt="phone"
            className="w-[300px] md:w-[380px]"
          />
        </div>

      </div>
    </section>
  );
}
