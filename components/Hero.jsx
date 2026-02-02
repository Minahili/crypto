import Image from "next/image";
import { FaBitcoin, FaEthereum } from "react-icons/fa";
import { SiTether, SiLitecoin } from "react-icons/si";

import uideck from "@/assets/uideck.svg";
import tailgrids from "@/assets/tailgrids.svg";
import lineicons from "@/assets/lineicons.svg";
import ayroui from "@/assets/ayroui.svg";
import plainadmin from "@/assets/plainadmin.svg";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-blue-50 via-white to-white pt-32 pb-20 overflow-hidden">

      <div className="relative max-w-4xl mx-auto text-center px-6">

        <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
          Next.js Template and Boilerplate
          <br />
          for Crypto, ICO and Web3
        </h1>

        <p className="mt-6 text-gray-600 max-w-2xl mx-auto leading-relaxed">
          A Next.js website template for Crypto Currency, Blockchain,
          ICO, and Web3 meticulously styled with Tailwind CSS.
        </p>

        {/* Crypto Icons */}
        <div className="flex justify-center gap-5 mt-8 text-xl">
          <div className="bg-orange-100 p-3 rounded-full text-orange-500">
            <FaBitcoin />
          </div>
          <div className="bg-blue-100 p-3 rounded-full text-blue-600">
            <FaEthereum />
          </div>
          <div className="bg-green-100 p-3 rounded-full text-green-500">
            <SiTether />
          </div>
          <div className="bg-gray-100 p-3 rounded-full text-gray-800">
            <SiLitecoin />
          </div>
        </div>

        <div className="mt-10">
          <button className="bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-4 rounded-full font-semibold shadow-lg">
            Buy Tokens 47% Off
          </button>
        </div>

      </div>

      {/* COMPANY LOGOS */}
      <div className="mt-24 text-center px-6">
        <h3 className="font-bold text-gray-800 text-lg">
          Join the 20,000+ companies using our platform
        </h3>

        <div className="flex flex-wrap justify-center items-center gap-12 mt-10 opacity-60">
          <Image src={uideck} alt="UIDesk" width={120} />
          <Image src={tailgrids} alt="TailGrids" width={120} />
          <Image src={lineicons} alt="Lineicons" width={120} />
          <Image src={ayroui} alt="Ayro UI" width={120} />
          <Image src={plainadmin} alt="PlainAdmin" width={120} />
        </div>
      </div>

    </section>
  );
}
