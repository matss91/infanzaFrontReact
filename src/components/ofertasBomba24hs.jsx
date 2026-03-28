import React from "react";
import SliderJugueteria from"../components/SliderJugueteria"
const CartelOfertas = () => {
  return (
    <div style={styles.banner}>
      <div style={styles.overlay}>
        <h1 style={styles.title}>🔥💣 OFERTAS BOMBAS 💣🔥</h1>
        <h2 style={styles.subtitle}>⏰ ¡24 HORAS SIN PARAR! ⏰</h2>

        <div style={styles.content}>
          <p>💥 Precios que explotan</p>
          <p>💥 Descuentos increíbles</p>
          <p>💥 ¡Aprovechá antes que vuelen!</p>
        </div>

        <div style={styles.footer}>
          🛒 Solo por tiempo limitado — 📍 ¡Vení ya!
        </div>
      </div>
      <SliderJugueteria></SliderJugueteria>
    </div>
  );
};

const styles = {
  banner: {
    width: "100%",
    minHeight: "250px",
    background: "linear-gradient(90deg, #ff0000, #ff9900)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    width: "100%",
    maxWidth: "1200px",
    textAlign: "center",
    color: "#fff",
    padding: "30px 20px",
  },
  title: {
    fontSize: "2.5rem",
    margin: "0",
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: "1.5rem",
    margin: "10px 0 20px",
    color: "#ffe600",
  },
  content: {
    fontSize: "1.2rem",
    marginBottom: "15px",
  },
  footer: {
    fontSize: "1rem",
    opacity: 0.9,
  },
};

export default CartelOfertas;