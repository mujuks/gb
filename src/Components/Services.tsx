import Header from "./Header";
import Footer from "./Footer";

export default function Services() {
  const services = [
    {
      title: "Waste Collection",
      icon: "🚛",
      desc: "We provide efficient commercial and residential garbage collection services across Nairobi. Our system ensures proper scheduling, clean pickup, and environmentally responsible disposal of all waste materials. We supply labeled bin liners and replace them after every collection."
    },
    {
      title: "Waste Recycling",
      icon: "♻️",
      desc: "We focus on sustainable recycling by sorting plastics, organic waste, and other materials. Organic waste is reused for productive purposes while plastics like PET and PP are sorted, baled, and sold to recycling partners such as WECCO Company."
    },
    {
      title: "Hazardous Waste Disposal",
      icon: "⚠️",
      desc: "We safely handle and dispose of hazardous waste materials following strict NEMA regulations. Our process includes identification, segregation, secure transportation, and safe final disposal to protect people and the environment."
    },
    {
      title: "Cleaning Services",
      icon: "✨",
      desc: "We provide professional cleaning services for hotels, restaurants, offices, and residential properties in Nairobi. Our clients include KFC, Steers, Kaldis Coffee House, Java House, and many more trusted businesses."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100">

      <Header />

      {/* HERO */}
      <section
        className="h-[60vh] bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1604187351574-c75ca79f5807')",
        }}
      >
        <div className="h-full w-full bg-black/60 flex items-center">
          <div className="max-w-7xl mx-auto px-6 text-white">
            <h1 className="text-5xl md:text-6xl font-extrabold">
              Our Services
            </h1>

            <p className="mt-4 text-lg max-w-3xl">
              Leinad Enterprises provides complete waste management solutions including collection,
              recycling, hazardous waste disposal, and professional cleaning services across Nairobi.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-green-800">
            What We Do
          </h2>
          <p className="text-gray-600 mt-3">
            Reliable, affordable, and environmentally responsible waste management solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md border-t-4 border-green-700 hover:shadow-xl transition"
            >
              <div className="text-5xl mb-4">
                {service.icon}
              </div>

              <h3 className="text-xl font-bold text-green-800">
                {service.title}
              </h3>

              <p className="mt-3 text-gray-600">
                {service.desc}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="bg-green-900 text-white rounded-3xl p-10 text-center">

          <h2 className="text-4xl font-bold">
            Need Professional Waste Management?
          </h2>

          <p className="mt-4">
            Contact Leinad Enterprises today and get a customized quote within 24 hours.
          </p>

          <button className="mt-6 bg-white text-green-900 px-8 py-3 rounded-full font-bold hover:bg-gray-200">
            GET A QUOTE
          </button>

        </div>

      </section>

      <Footer />

    </div>
  );
}