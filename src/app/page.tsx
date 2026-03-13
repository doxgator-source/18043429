"use client";

import { useEffect, useState } from "react";

const researchAreas = [
  {
    icon: "🧬",
    title: "Genomic Analysis",
    description: "Advanced DNA sequencing and variant interpretation powered by machine learning algorithms.",
  },
  {
    icon: "🔬",
    title: "Drug Discovery",
    description: "AI-driven compound screening to identify promising therapeutic candidates faster.",
  },
  {
    icon: "📊",
    title: "Clinical Data",
    description: "Real-world evidence synthesis and clinical trial optimization for better outcomes.",
  },
  {
    icon: "💻",
    title: "Bioinformatics",
    description: "Custom analytical pipelines designed for complex biological data challenges.",
  },
];

const capabilities = [
  "Multi-omics Integration",
  "Machine Learning Models",
  "High-Throughput Analysis",
  "Personalized Medicine",
  "Drug Repositioning",
  "Biomarker Discovery",
];

const stats = [
  { value: "150+", label: "Research Projects" },
  { value: "50+", label: "Partner Institutions" },
  { value: "10M+", label: "Data Points Analyzed" },
  { value: "95%", label: "Prediction Accuracy" },
];

const partners = [
  "Stanford Research",
  "MIT Labs",
  "Johns Hopkins",
  "Oxford University",
  "Cambridge Bio",
  "Harvard Medical",
];

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass py-4" : "py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path
                d="M20 4C20 4 8 12 8 20C8 28 20 36 20 36"
                stroke="#00D4AA"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M20 4C20 4 32 12 32 20C32 28 20 36 20 36"
                stroke="#7B68EE"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="20" cy="8" r="3" fill="#00D4AA" />
              <circle cx="14" cy="16" r="2.5" fill="#00D4AA" />
              <circle cx="26" cy="16" r="2.5" fill="#7B68EE" />
              <circle cx="12" cy="24" r="2.5" fill="#7B68EE" />
              <circle cx="28" cy="24" r="2.5" fill="#00D4AA" />
              <circle cx="20" cy="32" r="3" fill="#7B68EE" />
            </svg>
          </div>
          <span className="text-xl font-semibold tracking-wide">HELIX</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#home"
            className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            Home
          </a>
          <a
            href="#research"
            className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            Research
          </a>
          <a
            href="#capabilities"
            className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            Capabilities
          </a>
          <a
            href="#about"
            className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            About
          </a>
          <a
            href="#contact"
            className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            Contact
          </a>
        </nav>
        <a href="#contact" className="btn-primary hidden md:inline-flex">
          Partner With Us
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="helix-strand" />
        <div className="helix-strand" />
        <div className="helix-strand" />
        <div
          className="orb orb-accent animate-float"
          style={{ width: "500px", height: "500px", top: "10%", left: "-10%" }}
        />
        <div
          className="orb orb-secondary animate-float-delayed"
          style={{ width: "400px", height: "400px", bottom: "10%", right: "-5%" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-surface)] border border-[var(--color-accent)]/20">
          <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
          <span className="text-sm text-[var(--color-text-secondary)]">
            Independent Biotech Research
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Decoding Biology.
          <br />
          <span className="gradient-text">Accelerating Discovery.</span>
        </h1>

        <p className="text-xl md:text-2xl text-[var(--color-text-secondary)] max-w-3xl mx-auto mb-10">
          Independent biotech research powered by advanced data analytics. We turn
          complex biological data into actionable insights for breakthrough
          discoveries.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#research" className="btn-primary">
            Explore Our Research
          </a>
          <a href="#contact" className="btn-secondary">
            Partner With Us
          </a>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="glass rounded-xl p-6 text-center"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text">
                {stat.value}
              </div>
              <div className="text-sm text-[var(--color-text-secondary)] mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="py-16 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <p className="text-sm text-[var(--color-text-secondary)] uppercase tracking-widest">
          Trusted by leading institutions
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="flex animate-marquee">
          {[...partners, ...partners].map((partner, i) => (
            <div
              key={i}
              className="flex-shrink-0 mx-16 text-xl md:text-2xl font-semibold text-[var(--color-text-secondary)] opacity-50 hover:opacity-80 transition-opacity"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Research() {
  return (
    <section id="research" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm text-[var(--color-accent)] uppercase tracking-widest">
            Research Focus
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Areas of Expertise
          </h2>
          <p className="text-lg text-[var(--color-text-secondary)] mt-4 max-w-2xl mx-auto">
            Leading-edge research across the biotech spectrum, powered by
            cutting-edge data analytics and machine learning.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {researchAreas.map((area, i) => (
            <div key={i} className="card group">
              <div className="text-4xl mb-4">{area.icon}</div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-[var(--color-accent)] transition-colors">
                {area.title}
              </h3>
              <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section id="capabilities" className="py-24 bg-[var(--color-surface)]/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm text-[var(--color-accent)] uppercase tracking-widest">
              Our Approach
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              Data-Driven Biotech Innovation
            </h2>
            <p className="text-lg text-[var(--color-text-secondary)] mb-8">
              We combine deep scientific expertise with advanced analytics to
              uncover insights that accelerate the path from discovery to
              development.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {capabilities.map((cap, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-lg bg-[var(--color-surface)]"
                >
                  <div className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
                  <span className="text-sm">{cap}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-[var(--color-accent)]/20 to-[var(--color-accent-secondary)]/20 p-8 flex items-center justify-center">
              <svg
                width="300"
                height="300"
                viewBox="0 0 300 300"
                fill="none"
                className="opacity-80"
              >
                <circle
                  cx="150"
                  cy="150"
                  r="100"
                  stroke="var(--color-accent)"
                  strokeWidth="1"
                  strokeDasharray="8 8"
                />
                <circle
                  cx="150"
                  cy="150"
                  r="70"
                  stroke="var(--color-accent-secondary)"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                />
                <circle
                  cx="150"
                  cy="150"
                  r="40"
                  stroke="var(--color-accent)"
                  strokeWidth="2"
                />
                <circle cx="150" cy="150" r="15" fill="var(--color-accent)" />
                <path
                  d="M150 50 L150 100"
                  stroke="var(--color-accent-secondary)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <path
                  d="M150 200 L150 250"
                  stroke="var(--color-accent-secondary)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <path
                  d="M50 150 L100 150"
                  stroke="var(--color-accent-secondary)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <path
                  d="M200 150 L250 150"
                  stroke="var(--color-accent-secondary)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              </svg>
            </div>
            <div
              className="absolute -bottom-6 -right-6 w-32 h-32 rounded-xl bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 flex items-center justify-center"
              style={{ animation: "float 6s ease-in-out infinite" }}
            >
              <span className="text-4xl">🔬</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Impact() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div
        className="orb orb-accent"
        style={{
          width: "600px",
          height: "600px",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          opacity: 0.15,
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm text-[var(--color-accent)] uppercase tracking-widest">
            Our Impact
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Numbers That Speak
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-5xl md:text-6xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-[var(--color-text-secondary)]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 bg-[var(--color-surface)]/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <span className="text-sm text-[var(--color-accent)] uppercase tracking-widest">
              About Helix
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              Independent Research. Unbiased Insights.
            </h2>
            <div className="space-y-4 text-[var(--color-text-secondary)]">
              <p>
                Helix Data Analytics was founded on a simple premise: that the best
                science requires independence. Free from conflicts of interest, we
                provide unbiased, data-driven insights that pharmaceutical companies,
                research institutions, and biotech startups can trust.
              </p>
              <p>
                Our team of PhD-level scientists, bioinformaticians, and data
                scientists works across disciplines to deliver research that matters.
                We believe in the power of data to accelerate discovery and improve
                patient outcomes.
              </p>
            </div>
            <div className="mt-8 flex gap-4">
              <div className="p-4 rounded-lg bg-[var(--color-surface)]">
                <div className="text-2xl font-bold gradient-text">20+</div>
                <div className="text-sm text-[var(--color-text-secondary)]">
                  PhD Scientists
                </div>
              </div>
              <div className="p-4 rounded-lg bg-[var(--color-surface)]">
                <div className="text-2xl font-bold gradient-text">15+</div>
                <div className="text-sm text-[var(--color-text-secondary)]">
                  Years Experience
                </div>
              </div>
              <div className="p-4 rounded-lg bg-[var(--color-surface)]">
                <div className="text-2xl font-bold gradient-text">100%</div>
                <div className="text-sm text-[var(--color-text-secondary)]">
                  Independent
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative">
            <div className="aspect-video rounded-2xl bg-gradient-to-br from-[var(--color-secondary)] to-[var(--color-surface)] p-1">
              <div className="w-full h-full rounded-xl bg-[var(--color-surface)] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🧬</div>
                  <div className="text-lg font-semibold">Helix Data Analytics</div>
                  <div className="text-sm text-[var(--color-text-secondary)]">
                    Independent Biotech Research
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contact" className="py-24 relative">
      <div
        className="orb orb-secondary"
        style={{
          width: "500px",
          height: "500px",
          top: "0",
          right: "0",
          opacity: 0.2,
        }}
      />
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Accelerate Your Research?
        </h2>
        <p className="text-xl text-[var(--color-text-secondary)] mb-10 max-w-2xl mx-auto">
          Partner with Helix Data Analytics for independent, rigorous biotech
          research that delivers actionable insights.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="mailto:research@helixdataanalytics.com" className="btn-primary">
            Contact Us
          </a>
          <a href="mailto:info@helixdataanalytics.com" className="btn-secondary">
            Request Information
          </a>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-sm text-[var(--color-text-secondary)]">
            Or reach us directly at{" "}
            <a
              href="mailto:research@helixdataanalytics.com"
              className="text-[var(--color-accent)] hover:underline"
            >
              research@helixdataanalytics.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
                <path
                  d="M20 4C20 4 8 12 8 20C8 28 20 36 20 36"
                  stroke="#00D4AA"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M20 4C20 4 32 12 32 20C32 28 20 36 20 36"
                  stroke="#7B68EE"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="20" cy="8" r="3" fill="#00D4AA" />
                <circle cx="14" cy="16" r="2.5" fill="#00D4AA" />
                <circle cx="26" cy="16" r="2.5" fill="#7B68EE" />
                <circle cx="12" cy="24" r="2.5" fill="#7B68EE" />
                <circle cx="28" cy="24" r="2.5" fill="#00D4AA" />
                <circle cx="20" cy="32" r="3" fill="#7B68EE" />
              </svg>
              <span className="text-lg font-semibold">HELIX</span>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] max-w-sm">
              Independent biotech research powered by advanced data analytics.
              Decoding biology to accelerate breakthrough discoveries.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              <li>
                <a href="#research" className="hover:text-[var(--color-text-primary)] transition-colors">
                  Research
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-[var(--color-text-primary)] transition-colors">
                  Capabilities
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[var(--color-text-primary)] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[var(--color-text-primary)] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              <li>research@helixdataanalytics.com</li>
              <li>info@helixdataanalytics.com</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[var(--color-text-secondary)]">
            © 2026 Helix Data Analytics. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <Header />
      <Hero />
      <Partners />
      <Research />
      <Capabilities />
      <Impact />
      <About />
      <CTA />
      <Footer />
    </main>
  );
}
