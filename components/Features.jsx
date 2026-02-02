import {
  FaLock,
  FaRocket,
  FaGlobe,
  FaDatabase,
  FaDollarSign,
  FaChartLine,
} from "react-icons/fa";

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Crypto Feature
          </p>
          <h2 className="text-4xl font-bold mt-2">Best Features</h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Nunc sed congue arcu, et dignissim quam condimentum vel.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-y-14 gap-x-10 text-center">

          {/* Item */}
          {[
            { icon: <FaLock />, title: "Safe & Secure" },
            { icon: <FaRocket />, title: "Early Bonus" },
            { icon: <FaGlobe />, title: "Universal Access" },
            { icon: <FaDatabase />, title: "Secure Storage" },
            { icon: <FaDollarSign />, title: "Low Cost" },
            { icon: <FaChartLine />, title: "Several Profit" },
          ].map((item, index) => (
            <div key={index} className="px-6">
              <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-blue-600 text-white text-xl shadow-md">
                {item.icon}
              </div>
              <h3 className="mt-6 font-semibold text-lg">{item.title}</h3>
              <p className="text-gray-500 mt-3 text-sm">
                Lorem ipsum dolor sit amet consectetur elit,
                sed do eiusmod tempor labore labore et dolor.
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
