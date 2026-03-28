import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p style={styles.text}>© 2026 Mi Sitio</p>

      <a
        href="https://wa.me/5491160369269" // 🔥 poné tu número
        target="_blank"
        rel="noopener noreferrer"
        style={styles.whatsapp}
      >
        <FaWhatsapp size={28} />
      </a>
    </footer>
  );
};

const styles = {
  footer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    background: "#222",
    color: "#fff",
  },

  text: {
    margin: 0,
  },

  whatsapp: {
    color: "#25D366",
    textDecoration: "none",
  },
};

export default Footer;