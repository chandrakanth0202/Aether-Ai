"use client";
import { useState } from "react";
import Modal from "../components/Modal";

const sections = [
  {
    title: "AI Solutions",
    items: [
      "Custom Chatbots & RAG Systems",
      "Predictive Analytics Models",
      "NLP & Computer Vision Projects",
      "AI-Powered Web & Mobile Apps",
    ],
  },
  {
    title: "⚙️ Process Automation",
    items: [
      "Sales & Marketing Automation",
      "HR & Recruitment AI Agents",
      "Finance & Accounting Workflows",
      "Customer Support Automation",
    ],
  },
  {
    title: "💡 AI Consulting",
    items: [
      "Enterprise AI Roadmap",
      "Digital Transformation Strategy",
      "AI Infrastructure & MLOps",
    ],
  },
  {
    title: "🔬 Innovation Labs",
    items: [
      "Quantum AI Research & Development",
      "AI Hackathons",
      "Capstone Projects",
      "Startup Builder Program",
    ],
  },
  {
    title: "🛠️ Tools & Integrations",
    items: ["n8n", "Odoo ERP", "Data Pipeline Automation"],
  },
  {
    title: "🌱 Growth Solutions",
    items: [
      "AI-Powered Marketing",
      "Customer Intelligence",
      "Predictive Analytics for Growth",
    ],
  },
  {
    title: "💻 Tech Stack",
    items: ["Python", "LlamaIndex", "TensorFlow Quantum", "Next.js"],
  },
  {
    title: "🧠 AI Agent Development",
    items: [
      "Internal AI Assistants",
      "Data Analysis Bots",
      "Workflow AI Agents",
    ],
  },
  {
    title: "🤝 Partnerships",
    items: [
      "For Startups",
      "For Enterprises",
      "AI Investment & Venture Support",
    ],
  },
  {
    title: "📚 Case Studies",
    items: [
      "AI for E-Commerce",
      "AI for Healthcare",
      "AI for Manufacturing",
      "Quantum-AI Proof of Concepts",
    ],
  },
  {
    title: "💼 Consulting Services",
    items: [
      "Automation Audit",
      "Implementation Strategy",
      "ROI Optimization",
    ],
  },
  {
    title: "🏆 Success Stories",
    items: ["Client Testimonials", "Case Studies", "Partner Spotlights"],
  },
];

export default function Home() {
  const [open, setOpen] = useState(null);

  return (
    <div className="text-white">
      {/* Hero Section */}
      <section id="hero" className="h-screen flex flex-col items-center justify-center text-center bg-gradient-to-b from-black via-purple-900/20 to-black">
        <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
          Empowering the Future of Intelligence
        </h1>
        <p className="mt-6 text-gray-300 max-w-2xl">
          Build, automate, and innovate with AI-driven technology.
        </p>
        <div className="mt-8 flex gap-4">
          <a href="#services" className="bg-purple-600 px-6 py-3 rounded-lg hover:bg-purple-700 font-semibold">
            Get Started
          </a>
          <a href="#about" className="border border-purple-500 px-6 py-3 rounded-lg hover:bg-purple-600/40 font-semibold">
            View Documentation
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-black text-center">
        <h2 className="text-4xl font-bold mb-10 text-purple-400">Our Solutions</h2>
        <div className="grid md:grid-cols-3 gap-8 px-10">
          {sections.map((section, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-purple-800/20 to-blue-800/20 border border-purple-600/30 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform"
            >
              <h3 className="text-2xl font-semibold mb-4">{section.title}</h3>
              <ul className="text-gray-400 text-left list-disc pl-5 space-y-1">
                {section.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
              <div className="mt-6 flex gap-4 justify-center">
                <button
                  onClick={() => setOpen(section)}
                  className="bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-700 text-sm font-semibold"
                >
                  Get Started
                </button>
                <button
                  onClick={() => setOpen(section)}
                  className="border border-purple-500 px-4 py-2 rounded-lg hover:bg-purple-600/40 text-sm font-semibold"
                >
                  View Documentation
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-to-b from-black to-gray-900 text-center px-8">
        <h2 className="text-4xl font-bold mb-6 text-blue-400">About Aether AI</h2>
        <p className="max-w-3xl mx-auto text-gray-300 leading-relaxed">
          Aether AI is a future-focused platform integrating AI, data intelligence,
          and process automation to empower organizations to innovate and grow faster.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-center">
        <h2 className="text-4xl font-bold mb-8 text-purple-400">Get in Touch</h2>
        <p className="text-gray-300 mb-4">Let’s collaborate and shape the future together.</p>
        <a href="mailto:contact@aether.ai" className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-lg font-semibold">
          Contact Us
        </a>
      </section>

      <Modal
        isOpen={!!open}
        onClose={() => setOpen(null)}
        title={open?.title}
        content={open?.items.map((item, i) => <li key={i}>{item}</li>)}
      />
    </div>
  );
}
