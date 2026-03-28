import { useState, useEffect } from "react";

const slides = [
  {
    id: 1,
    image: "/imagen1.jpg",
    title: "¡Nuevos juguetes!",
  },
  {
    id: 2,
    image: "/imagen2.jpg",
    title: "Ofertas especiales",
  },
  {
    id: 3,
    image: "/imagen3.jpg",
    title: "Diversión asegurada",
  },
  {
    id: 4,
    image: "/imagen4.jpg",
    title: "¡Nuevos juguetes!",
  },
  {
    id: 5,
    image: "/imagen5.jpg",
    title: "Ofertas especiales",
  },
  {
    id: 6,
    image: "/imagen6.jpg",
    title: "Diversión asegurada",
  }
];

export default function SliderJugueteria() {
  const [current, setCurrent] = useState(0);

  // Auto-slide cada 4 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent((current + 1) % slides.length);
  };

  return (
    <div style={styles.container}>
      <img
        src={slides[current].image}
        alt={slides[current].title}
        style={styles.image}
      />

      <h2 style={styles.title}>{slides[current].title}</h2>

      <button onClick={prevSlide} style={styles.buttonLeft}>
        ◀
      </button>
      <button onClick={nextSlide} style={styles.buttonRight}>
        ▶
      </button>
    </div>
  );
}

const styles = {
  container: {
    position: "relative",
    width: "100vw",
    height: "400px",
    overflow: "hidden",
    backgroundColor: "#e8e3e3", // fondo para espacios vacíos
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "contain", // 👈 evita recorte
    objectPosition: "center", // 👈 centra la imagen
    
  },
  title: {
    position: "absolute",
    bottom: "20px",
    left: "20px",
    color: "#fff",
    background: "rgba(0,0,0,0.5)",
    padding: "10px",
    borderRadius: "8px",
  },
  buttonLeft: {
    position: "absolute",
    top: "50%",
    left: "10px",
    transform: "translateY(-50%)",
    fontSize: "20px",
    background: "rgba(0,0,0,0.5)",
    color: "#fff",
    border: "none",
    padding: "10px",
    cursor: "pointer",
  },
  buttonRight: {
    position: "absolute",
    top: "50%",
    right: "10px",
    transform: "translateY(-50%)",
    fontSize: "20px",
    background: "rgba(0,0,0,0.5)",
    color: "#fff",
    border: "none",
    padding: "10px",
    cursor: "pointer",
  },
};