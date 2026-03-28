
import React from "react";

function BotonWhatsApp() {
  const numeroDueno = "1160369269"; // 👈 número del dueño
  const mensaje = "Hola, quiero hacer una consulta";

  const handleClick = () => {
    const url = `https://wa.me/${numeroDueno}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  return (
    <button onClick={handleClick}>
      Consultar por WhatsApp
    </button>
  );
}

export default BotonWhatsApp;