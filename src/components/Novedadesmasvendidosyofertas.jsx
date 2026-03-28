import React, { useState } from "react";

// Lista de productos con imagen, nombre y tipo
const productos = [
  { id: 1, nombre: "Auto RC", tipo: "mas_vendidos", img: "/LEGO.png" },
  { id: 2, nombre: "Muñeca Barbie", tipo: "novedades", img: "/sixseven.png" },
  { id: 3, nombre: "Lego Star Wars", tipo: "ofertas", img: "/legostarwars.jpg" },
  { id: 4, nombre: "Pelota fútbol", tipo: "mas_vendidos", img: "/ditoys.png" },
  { id: 5, nombre: "Puzzle 1000 piezas", tipo: "novedades", img: "/rompecabezas.webp" },
  { id: 6, nombre: "Camión juguete", tipo: "ofertas", img: "/camionjuguete.webp" },
  { id: 7, nombre: "Dinosaurio", tipo: "mas_vendidos", img: "/bandai.png" },
  { id: 8, nombre: "Juego de mesa", tipo: "novedades", img: "/tebas.webp" },
  { id: 9, nombre: "Helicóptero", tipo: "ofertas", img: "/Helicopterodejuguete.jpg" },
  { id: 10, nombre: "Dinosaurio", tipo: "mas_vendidos", img: "/Hasbro.jpg" },
  { id: 11, nombre: "Juego de mesa", tipo: "novedades", img: "/bartolito.jpg" },
  { id: 12, nombre: "Helicóptero", tipo: "ofertas", img: "/camionjuguete.jpg" },
];

const OfertaNovedadesMasVendido = () => {
  const [seccionActiva, setSeccionActiva] = useState("ofertas");

  const filtrados = productos
    .filter((p) => p.tipo === seccionActiva)
    .slice(0, 5);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      {/* BOTONES */}
      <div style={styles.botones}>
        <button
          onClick={() => setSeccionActiva("mas_vendidos")}
          style={{
            ...styles.boton,
            backgroundColor: seccionActiva === "mas_vendidos" ? "#ff4d6d" : "#ddd",
            color: seccionActiva === "mas_vendidos" ? "#fff" : "#000",
          }}
        >
          🔥 Marcas
        </button>

        <button
          onClick={() => setSeccionActiva("novedades")}
          style={{
            ...styles.boton,
            backgroundColor: seccionActiva === "novedades" ? "#ff4d6d" : "#ddd",
            color: seccionActiva === "novedades" ? "#fff" : "#000",
          }}
        >
          🆕 Novedades
        </button>

        <button
          onClick={() => setSeccionActiva("ofertas")}
          style={{
            ...styles.boton,
            backgroundColor: seccionActiva === "ofertas" ? "#ff4d6d" : "#ddd",
            color: seccionActiva === "ofertas" ? "#fff" : "#000",
          }}
        >
          💸 Ofertas
        </button>
      </div>

      {/* PRODUCTOS */}
      <div style={styles.grid}>
        {filtrados.map((prod) => (
          <div key={prod.id} style={styles.card}>
            <img src={prod.img} alt={prod.nombre} style={styles.img} />
            <p style={styles.nombre}>{prod.nombre}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  botones: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  boton: {
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    transition: "0.3s",
    cursor: "pointer",
  },
  img: {
    width: "100%",
    height: "400px",
    objectFit: "contain", // 👈 CAMBIO CLAVE
    borderRadius: "8px",
    marginBottom: "10px",
    backgroundColor: "#fff", // opcional: evita fondos raros
  },
  nombre: {
    fontWeight: "bold",
  },
};

export default OfertaNovedadesMasVendido;