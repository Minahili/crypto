export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-20 bg-gray-50">
      <div className="grid md:grid-cols-2 gap-16 items-start">

        {/* LEFT SIDE */}
        <div>
          <p className="text-blue-600 font-semibold uppercase text-sm tracking-wider">
            CONTACT US
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-10">
            Let's talk about <br /> your problem.
          </h2>

          <div className="grid md:grid-cols-2 gap-8 text-gray-600">

            <div>
              <h4 className="font-semibold text-black mb-2">Our Location</h4>
              <p className="text-sm leading-relaxed">
                401 Broadway, 24th Floor,
                <br /> Orchard View, London
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-black mb-2">Email Address</h4>
              <p className="text-sm">info@yourdomain.com</p>
              <p className="text-sm">contact@yourdomain.com</p>
            </div>

            <div>
              <h4 className="font-semibold text-black mb-2">Phone Number</h4>
              <p className="text-sm">+00 846 7344</p>
              <p className="text-sm">+00 9475 4543</p>
            </div>

            <div>
              <h4 className="font-semibold text-black mb-2">How Can We Help?</h4>
              <p className="text-sm">
                Tell us your problem we will get back to you ASAP.
              </p>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="bg-white p-10 rounded-xl shadow-lg">
          <h3 className="text-2xl font-semibold mb-8">
            Send us a Message
          </h3>

          <form className="space-y-5">

            <div>
              <label className="text-sm font-medium">Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Email Address*</label>
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Message*</label>
              <textarea
                rows="4"
                placeholder="Type your message"
                className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-full hover:bg-blue-700 transition"
            >
              Send Message
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}
