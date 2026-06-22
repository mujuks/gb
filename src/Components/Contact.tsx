import Header from "./Header";
import Footer from "./Footer";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  const contactInfo = [
    {
      icon: <Phone size={34} />,
      title: "Call Us",
      text: "+254 789 362 707 / +254 737 501 479",
      link: "tel:+254789362707",
    },
    {
      icon: <Mail size={34} />,
      title: "Email",
      text: "info@leinadenterprises.com",
      link: "mailto:info@leinadenterprises.com",
    },
    {
      icon: <MapPin size={34} />,
      title: "Location",
      text: "Town House 2nd Floor, Nairobi",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      {/* HERO */}
      <section
        className="h-[50vh] bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521791136064-7986c2920216')",
        }}
      >
        <div className="w-full h-full bg-black/60 flex items-center">
          <div className="max-w-7xl mx-auto px-6 text-white">
            <h1 className="text-5xl md:text-6xl font-extrabold">
              Contact Leinad Enterprises
            </h1>
            <p className="mt-4 text-lg max-w-2xl">
              Get in touch for professional waste management and cleaning services.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT CARDS */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-6">
          {contactInfo.map((item, index) => (
            <a
              key={index}
              href={item.link || "#"}
              className="bg-white p-8 rounded-2xl shadow-md text-center border-t-4 border-green-700 hover:-translate-y-2 transition block"
            >
              <div className="text-green-700 flex justify-center mb-4">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="text-gray-600 mt-3">{item.text}</p>
            </a>
          ))}
        </div>
      </section>

      {/* FORM + MAP */}
      <section className="max-w-7xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-10">
        {/* FORM */}
        <div className="bg-white p-8 rounded-3xl shadow-lg">
          <h2 className="text-3xl font-bold text-green-800 mb-6">
            Send Us A Message
          </h2>

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 border rounded-xl mb-4 focus:outline-green-600"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-4 border rounded-xl mb-4 focus:outline-green-600"
          />

          <input
            type="text"
            placeholder="Phone Number"
            className="w-full p-4 border rounded-xl mb-4 focus:outline-green-600"
          />

          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full p-4 border rounded-xl mb-4 focus:outline-green-600"
          />

          <button className="bg-green-700 text-white px-8 py-3 rounded-full font-bold hover:bg-green-800 transition w-full">
            SEND MESSAGE
          </button>
        </div>

        {/* LIVE MAP */}
        <div className="rounded-3xl overflow-hidden shadow-lg">
          <iframe
            title="Leinad Enterprises Location"
            src="https://www.google.com/maps?q=Town%20House%20Nairobi&output=embed"
            width="100%"
            height="100%"
            className="min-h-105"
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="bg-[#212121] text-white rounded-3xl p-10 text-center">
          <h2 className="text-4xl font-bold">
            Need Waste Collection Services?
          </h2>
          <p className="mt-4">
            Contact Leinad Enterprises today and get a customized quotation.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}