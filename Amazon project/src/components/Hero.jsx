import React, { useState, useEffect } from "react";

const slides = [
  {
    bg: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    title: "Great Indian Festival",
    subtitle: "Up to 80% off on Electronics, Fashion & More",
    cta: "Shop Now",
    emoji: "🎉",
  },
  {
    bg: "linear-gradient(135deg, #2d5016 0%, #4a7c59 50%, #76b041 100%)",
    title: "Prime Deals",
    subtitle: "Exclusive deals for Prime members — Join today!",
    cta: "Try Prime",
    emoji: "⚡",
  },
  {
    bg: "linear-gradient(135deg, #7b2d8b 0%, #a855b8 50%, #e040fb 100%)",
    title: "New Launches",
    subtitle: "Latest gadgets & devices — Be the first to own",
    cta: "Explore",
    emoji: "🚀",
  },
];

function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hero" style={{ background: slides[current].bg }}>
      <div className="hero-content">
        <div className="hero-emoji">{slides[current].emoji}</div>
        <h1 className="hero-title">{slides[current].title}</h1>
        <p className="hero-sub">{slides[current].subtitle}</p>
        <button className="hero-cta">{slides[current].cta}</button>
      </div>

      {/* Dots */}
      <div className="hero-dots">
        {slides.map((_, i) => (
          <span
            key={i}
            className={`hero-dot ${i === current ? "dot-active" : ""}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>

      {/* Arrows */}
      <button className="hero-arrow hero-prev" onClick={() => setCurrent((current - 1 + slides.length) % slides.length)}>
        <i className="fas fa-chevron-left"></i>
      </button>
      <button className="hero-arrow hero-next" onClick={() => setCurrent((current + 1) % slides.length)}>
        <i className="fas fa-chevron-right"></i>
      </button>
    </div>
  );
}

export default Hero;