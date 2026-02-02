import Image from "next/image";
import blog1 from "../assets/blog1.png";
import blog2 from "../assets/blog2.jpg";

export default function Footer() {
  return (
    <footer className="bg-white pt-20">

      {/* NEWSLETTER */}
      <div className="max-w-6xl mx-auto px-6 md:px-20 mb-20">
        <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white p-10 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-6">

          <div>
            <h3 className="text-2xl font-semibold mb-2">Newsletter</h3>
            <p className="text-sm text-gray-200">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          <div className="flex w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter email address"
              className="bg-white px-5 py-3 rounded-l-full text-black w-full md:w-72 outline-"
            />
            <button className="bg-blue-500 px-6 rounded-r-full">
              Submit
            </button>
          </div>

        </div>
      </div>

      {/* FOOTER LINKS */}
      <div className="max-w-6xl mx-auto px-6 md:px-20 pb-14 grid md:grid-cols-4 gap-12">

        {/* LOGO + DESC */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-black">Crypto</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="font-semibold mb-4 text-black">Quick Links</h4>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li>What's ICO</li>
            <li>Roadmap</li>
            <li>Whitepaper</li>
            <li>Social Network</li>
            <li>Join Us</li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h4 className="font-semibold mb-4 text-black">Supports</h4>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li>Settings & Privacy</li>
            <li>Help & Support</li>
            <li>Terms & Conditions</li>
            <li>24/7 Supports</li>
            <li>On Point FAQ</li>
          </ul>
        </div>

        {/* NEWS & POST */}
        <div>
          <h4 className="font-semibold mb-4 text-black">News & Post</h4>

          <div className="space-y-4">

            <div className="flex gap-3">
              <Image
                src={blog1}
                alt="blog"
                className="w-14 h-14 rounded-md object-cover"
              />
              <div>
                <p className="text-sm text-gray-700">
                  Laboris nisi aliquip dum exylium como cons.
                </p>
                <span className="text-xs text-gray-400">
                  Aug 21 2024
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <Image
                src={blog2}
                alt="blog"
                className="w-14 h-14 rounded-md object-cover"
              />
              <div>
                <p className="text-sm text-gray-700">
                  Expones as materie br mate insited build.
                </p>
                <span className="text-xs text-gray-400">
                  Aug 21 2024
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="border-t text-center py-6 text-sm text-gray-400">
        © {new Date().getFullYear()} Crypto - All Rights Reserved.
      </div>

    </footer>
  );
}
