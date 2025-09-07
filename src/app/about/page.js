import { Lightbulb, Leaf, Users, Globe, Zap, Utensils, Instagram } from "lucide-react";

export default function About() {
  const highlights = [
    {
      title: "Zero-Waste Farming",
      desc: "We create a circular farming system where waste from one process becomes input for another — livestock, fish, and crops work together in balance.",
      icon: <Leaf className="w-8 h-8 text-green-700" />,
    },
    {
      title: "Tech-Driven Innovation",
      desc: "Our model integrates AI, drones, and solar energy to maximize efficiency, productivity, and sustainability in agriculture.",
      icon: <Zap className="w-8 h-8 text-green-700" />,
    },
    {
      title: "Community Empowerment",
      desc: "Through training, skill development, and entrepreneurship, we enable rural communities to become self-sufficient and economically resilient.",
      icon: <Users className="w-8 h-8 text-green-700" />,
    },
    {
      title: "Global Inspiration",
      desc: "We learn from successful integrated farms in India and abroad, adapting global best practices into a scalable, local-first model.",
      icon: <Globe className="w-8 h-8 text-green-700" />,
    },
    {
      title: "Vision for the Future",
      desc: "Our venture aligns with the UN SDGs — No Poverty, Zero Hunger, Climate Action, and Responsible Consumption.",
      icon: <Lightbulb className="w-8 h-8 text-green-700" />,
    },
    {
      title: "Farm-to-Table Model",
      desc: "We extend our farming ecosystem into catering and takeaway services, creating jobs and new revenue streams while promoting healthy, local food.",
      icon: <Utensils className="w-8 h-8 text-green-700" />,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 font-sans">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold text-green-800 tracking-tight">
          About Syed & Syeda Integrated Farming
        </h2>
        <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          We are reimagining agriculture through{" "}
          <span className="font-semibold text-green-700">innovation</span>,{" "}
          <span className="font-semibold text-green-700">sustainability</span>,
          and community-driven growth. Our mission is to build a future where
          farming is self-sufficient, tech-enabled, and environmentally friendly.
        </p>
      </div>

      {/* Cards */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {highlights.map((item, idx) => (
          <div
            key={idx}
            className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 border border-green-100 hover:-translate-y-1"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 bg-green-100 rounded-xl group-hover:bg-green-200 transition-colors duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-green-800 group-hover:text-green-600 transition-colors">
                {item.title}
              </h3>
            </div>
            <p className="text-gray-600 leading-relaxed text-base group-hover:text-gray-700 transition-colors">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Business Info Section */}
      <div className="mt-20 max-w-4xl mx-auto text-center">
        <h3 className="text-3xl font-extrabold text-green-800 mb-6">
          Our Business
        </h3>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          Our business is focused on building a sustainable, technology-driven
          integrated farming model that empowers individuals and communities to
          become self-sufficient and economically independent.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          We aim to revolutionize agriculture in small villages by leveraging AI,
          drones, and solar energy to improve efficiency, reduce waste, and
          promote environmentally friendly practices.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          Our zero-waste approach ensures that byproducts from one function are
          reused in another—creating a closed-loop system that supports livestock
          such as goats, chickens, fish, and ducks.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          We are also developing a farm-to-table catering and takeaway business
          to generate more employment and maximize the value of our farm produce
          for healthy living.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed">
          As we grow, we are actively working to expand our network of investors
          and partners, explore innovative solutions, and offer integrated
          farming as a service — helping others replicate our model to build a
          more resilient and sustainable agricultural ecosystem.
        </p>
      </div>

      {/* Founder Section */}
      <div className="mt-20 max-w-4xl mx-auto text-center">
        <h3 className="text-3xl font-extrabold text-green-800 mb-6">
          Meet the Founder
        </h3>
        <div className="flex flex-col items-center md:flex-row md:items-center md:justify-center gap-8">
          {/* Founder Image */}
          <img
            src="/founder-pic.jpg" // place your picture in public folder as founder.jpg
            alt="Founder"
            className="w-40 h-40 rounded-full shadow-lg object-cover border-4 border-green-200"
          />

          {/* Founder Info */}
          <div className="text-center md:text-left">
            <h4 className="text-2xl font-bold text-green-800">
              Syed Mustafa Jibran
            </h4>
            <p className="text-gray-600 mt-2">
              Founder & Visionary behind Syed & Syeda Integrated Farming
            </p>
            <p className="mt-3 text-gray-700">
              📧{" "}
              <a
                href="mailto:syedmustafajibran@hotmail.com"
                className="text-green-700 hover:underline"
              >
                syedmustafajibran@hotmail.com
              </a>
            </p>
            <p className="text-gray-700">
              📱{" "}
              <a
                href="tel:+15512639323"
                className="text-green-700 hover:underline"
              >
                +15512639323
              </a>
            </p>
            <p className="text-gray-700 mt-3 flex items-center justify-center md:justify-start gap-2">
              <Instagram className="w-5 h-5 text-pink-600" />
              <a
                href="https://www.instagram.com/mu4as_a?igsh=NTdpazBienV5eWs1&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-700 hover:underline"
              >
                Follow on Instagram
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
