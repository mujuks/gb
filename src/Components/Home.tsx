import Header from "./Header";
import Footer from "./Footer";
import { Link } from "react-router-dom";

export default function Home() {
  const pillars = [
    {
      title: "RE-USE",
      icon: "♻️",
      desc: "We separate organic waste from inorganic waste and return organic waste for useful purposes.",
    },
    {
      title: "RECYCLING",
      icon: "🔄",
      desc: "We recycle used materials including cooking oil and plastics to reduce environmental impact.",
    },
    {
      title: "REDUCE",
      icon: "🌱",
      desc: "We sort plastics and other materials to reduce waste and promote responsible disposal.",
    },
  ];

  const services = [
    {
      title: "Garbage Collection",
      icon: "🚛",
      desc: "Reliable commercial and residential garbage collection services around Nairobi.",
    },
    {
      title: "Waste Recycling",
      icon: "♻️",
      desc: "We recycle plastics, organic waste and partner with recycling companies.",
    },
    {
      title: "Hazardous Waste Disposal",
      icon: "⚠️",
      desc: "Safe and compliant handling and disposal of hazardous materials.",
    },
    {
      title: "Cleaning Services",
      icon: "✨",
      desc: "Professional cleaning services for hotels, restaurants and businesses.",
    },
  ];

  const stats = [
    { number: "500+", title: "Happy Clients" },
    { number: "1200+", title: "Projects Completed" },
    { number: "100%", title: "Service Guarantee" },
    { number: "50+", title: "Dedicated Staff" },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      {/* HERO SECTION */}
      <section
        className="h-[90vh] bg-cover bg-center relative"
        style={{
          backgroundImage: "url('/HomeHerosection.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/60 flex items-center">
          <div className="max-w-7xl mx-auto px-6 text-white">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-5">
              LEINAD ENTERPRISES
            </h1>

            <p className="text-xl max-w-3xl mb-8">
              We offer reliable garbage collection solutions for corporate and residential clients in Nairobi.
            </p>

            {/* ✅ FIXED BUTTONS */}
            <div className="flex gap-5 flex-wrap">
              <Link to="/contact">
                <button className="bg-green-700 px-8 py-4 rounded-full font-bold hover:bg-green-800 transition">
                  CONTACT US
                </button>
              </Link>

              <Link to="/about">
                <button className="border border-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-black transition">
                  MORE INFO
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ECO PROCESS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center text-green-900 mb-10">
          Our Eco Process
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md border-t-4 border-green-700 text-center hover:-translate-y-2 transition"
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-2xl font-bold text-green-800">{item.title}</h3>
              <p className="mt-3 text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-10 items-center">
        <img
          src="/HomeP2.jpg"
          alt="About Leinad Enterprises"
          className="rounded-3xl shadow-xl w-full object-cover"
        />

        <div>
          <h4 className="text-green-700 font-bold tracking-widest">
            WHO WE ARE
          </h4>

          <h2 className="text-4xl font-bold mt-3">
            LEINAD ENTERPRISES LIMITED
          </h2>

          <p className="mt-5 text-gray-600 leading-relaxed">
            We are a fully operational waste management company providing garbage collection and cleaning solutions to corporate and residential clients across Nairobi.
          </p>

          <div className="mt-6 bg-green-700 text-white p-5 rounded-xl font-bold">
            BIN IT, BAG IT & WE COLLECT IT!
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-10">
            OUR SERVICES
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl shadow-md border-t-4 border-green-700 bg-gray-50 hover:shadow-lg transition"
              >
                <div className="text-4xl">{service.icon}</div>
                <h3 className="text-xl font-bold mt-4">{service.title}</h3>
                <p className="text-gray-600 mt-3">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-green-900 text-white py-14">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <h2 className="text-5xl font-bold">{stat.number}</h2>
              <p className="uppercase mt-3">{stat.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="bg-[#212121] text-white rounded-3xl p-10 text-center">
          <h2 className="text-4xl font-bold">GET A FREE QUOTE TODAY</h2>
          <p className="mt-4">
            Contact us and receive a customized quote within 24 hours.
          </p>

          <Link to="/contact">
            <button className="mt-6 bg-green-700 px-8 py-3 rounded-full font-bold hover:bg-green-800 transition">
              REQUEST QUOTE
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}