export default function Testimonials() {
  const testimonials = [
    {
      name: "Jason Roy",
      role: "CEO, Crypto",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      text: "I believe in lifelong learning and this project helped me grow my knowledge in blockchain and Web3 technologies.",
    },
    {
      name: "Mariya Merry",
      role: "CTO, Bitcoin",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      text: "Very professional template and clean design. Perfect for ICO and crypto startups.",
    },
    {
      name: "Arika Joy",
      role: "UI Designer",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      text: "Modern layout, smooth responsiveness and very easy to customize.",
    },
    {
      name: "David William",
      role: "Developer",
      image: "https://randomuser.me/api/portraits/men/76.jpg",
      text: "The structure is clean and scalable. Highly recommended for production projects.",
    },
  ];

  return (
    <section className="py-20 bg-blue-50 px-6 md:px-20">
      <div className="text-center mb-12">
        <p className="text-blue-600 font-semibold">TESTIMONIALS</p>
        <h2 className="text-3xl md:text-4xl font-bold">
          What Our Client Say's
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <div className="flex items-center gap-4 mb-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <h4 className="font-semibold">{item.name}</h4>
                <p className="text-sm text-gray-500">{item.role}</p>
              </div>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
