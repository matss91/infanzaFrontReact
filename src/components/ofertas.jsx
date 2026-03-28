import React from "react";

const InfoEnvios = () => {
  return (
    <div style={styles.container}>
      <p style={styles.title}>🚚 Envíos a todo el país</p>
      <p style={styles.text}>Comprá tus juguetes favoritos y recibilos sin moverte de casa</p>

      <p style={styles.title}>💳 3 cuotas sin interés</p>
      <p style={styles.text}>Pagá con tarjetas de crédito Visa y Mastercard</p>

      <p style={styles.title}>📲 Atención por WhatsApp</p>
      <p style={styles.text}>Ventas exclusivamente telefónicas para una mejor atención</p>

      <p style={styles.title}>🧸 ¡Diversión asegurada para todas las edades!</p>
    </div>
  );
};

const styles = {
  container: {
  backgroundColor: "#fff3f8",
  padding: "40px",
  borderRadius: "0", // importante si querés full width real
  fontFamily: "Arial, sans-serif",
  lineHeight: "1.8",
  width: "100%",
  fontSize: "1.2rem",
},
  title: {
    fontWeight: "bold",
    fontSize: "1.5rem",
    marginBottom: "8px",
  },
  text: {
    marginBottom: "20px",
  },
};

export default InfoEnvios;