import React, { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      setMensaje("Por favor ingresá un email válido");
      return;
    }

    console.log("Email enviado:", email);

    setMensaje("¡Gracias por suscribirte!");
    setEmail("");
  };

  return (
    <section style={styles.container}>
      <div style={styles.row}>
        
        <div style={styles.text}>
          <h2>Recibí nuestras novedades</h2>
          <p>Suscribite para enterarte de nuestras últimas noticias y ofertas.</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            placeholder="Tu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Suscribirme
          </button>
        </form>

      </div>

      {mensaje && <p style={styles.mensaje}>{mensaje}</p>}
    </section>
  );
};

const styles = {
  container: {
    width: "100%",
    padding: "2rem",
    background: "#f5f5f5",
  },

  row: {
  display: "flex",
  alignItems: "center",
  gap: "1rem",
},

text: {
  whiteSpace: "nowrap", // evita salto de línea
},

form: {
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  flex: 1,
},

  input: {
    flex: 2,
    padding: "0.5rem",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },

  button: {
    padding: "0.5rem 1rem",
    borderRadius: "5px",
    border: "none",
    background: "#007bff",
    color: "#fff",
    cursor: "pointer",
  },

  mensaje: {
    marginTop: "1rem",
    color: "green",
  },
};

export default Newsletter;