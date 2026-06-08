import { useState, useEffect } from 'react';

const slides = [
  { src: '/images/airmag.jpg', alt: 'Nike Air Mag' },
  { src: '/images/polera10.png', alt: 'Camiseta básica' },
  { src: '/images/poleron10.png', alt: 'Sudadera' },
  { src: '/images/pantalon10.png', alt: 'Pantalones' }
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer); // Limpieza al desmontar
  }, []);

  return (
    <section className="carousel container autoplay-only" aria-label="Galería de productos">
      <div className="carousel-inner">
        {slides.map((slide, index) => (
          <div key={index} className={`slide ${index === current ? 'active' : ''}`} style={{ display: index === current ? 'block' : 'none' }}>
            <img src={slide.src} alt={slide.alt} />
          </div>
        ))}
      </div>
      <button className="carousel-btn prev" aria-label="Anterior" onClick={() => setCurrent((current - 1 + slides.length) % slides.length)}>‹</button>
      <button className="carousel-btn next" aria-label="Siguiente" onClick={() => setCurrent((current + 1) % slides.length)}>›</button>
    </section>
  );
}