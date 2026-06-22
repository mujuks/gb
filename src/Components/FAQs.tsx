import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function FAQs() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      category: "Services",
      question: "What waste management services do you offer?",
      answer:
        "We offer garbage collection, recycling services, hazardous waste disposal, and commercial cleaning services across Nairobi.",
    },
    {
      category: "Services",
      question: "Do you collect waste from residential areas?",
      answer:
        "Yes, we serve both residential estates and commercial clients with scheduled pickups.",
    },
    {
      category: "Pricing",
      question: "How much do your services cost?",
      answer:
        "Pricing depends on location, volume of waste, and service type. We provide custom quotations within 24 hours.",
    },
    {
      category: "Pricing",
      question: "Do you offer monthly packages?",
      answer:
        "Yes, we offer affordable monthly waste collection contracts for homes and businesses.",
    },
    {
      category: "Safety",
      question: "How do you handle hazardous waste?",
      answer:
        "We follow strict NEMA guidelines to safely collect, transport, and dispose hazardous waste materials.",
    },
    {
      category: "Safety",
      question: "Is your disposal environmentally friendly?",
      answer:
        "Yes, we prioritize recycling and eco-friendly disposal methods to protect the environment.",
    },
  ];

  const categories = ["All", "Services", "Pricing", "Safety"];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;

    const matchesSearch =
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      {/* HERO */}
      <section className="bg-green-900 text-white py-16 text-center">
        <h1 className="text-5xl font-bold">Frequently Asked Questions</h1>
        <p className="mt-4 text-lg">
          Find answers about our services, pricing, and safety standards
        </p>
      </section>

      {/* SEARCH + CATEGORIES */}
      <section className="max-w-7xl mx-auto px-6 py-10">

        {/* SEARCH */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search FAQs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-4 rounded-full border shadow-sm focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>

        {/* CATEGORIES */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full font-semibold transition ${
                activeCategory === cat
                  ? "bg-green-700 text-white"
                  : "bg-white text-gray-700 border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ LIST */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                {/* QUESTION */}
                <button
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="w-full text-left p-5 flex justify-between items-center"
                >
                  <span className="font-semibold text-gray-800">
                    {faq.question}
                  </span>

                  <span className="text-green-700 text-2xl">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {/* ANSWER (smooth animation) */}
                <div
                  className={`px-5 overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-40 pb-5 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* EMPTY STATE */}
        {filteredFaqs.length === 0 && (
          <p className="text-center text-gray-500 mt-10">
            No FAQs found matching your search.
          </p>
        )}
      </section>

      <Footer />
    </div>
  );
}