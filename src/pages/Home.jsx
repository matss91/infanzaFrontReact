import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import OfertaNovedadesMasVendido from "../components/Novedadesmasvendidosyofertas";
import CartelOfertas from "../components/ofertasBomba24hs";
import Newsletter from "../components/EmailNovedades";
import InfoEnvios from "../components/ofertas";

function Home() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 576);

  // Detectar cambios de tamaño de pantalla
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 576);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Función para aplicar estilos responsive fácilmente
  const getStyle = () => (isMobile ? { width: "100%", margin: "0" } : styles.componente);

  return (
    <div style={styles.container}>
      {/* Botón Volver */}
      <Link to="/" style={styles.botonVolver}>
        Volver
      </Link>

      {/* Componentes principales */}
      <OfertaNovedadesMasVendido style={getStyle()} />

      {/* CartelOfertas solo en escritorio */}
      {!isMobile && <CartelOfertas style={styles.componente} />}

      {/* Newsletter solo en escritorio */}
      {!isMobile && <Newsletter style={styles.componente} />}

      <InfoEnvios style={getStyle()} />
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    padding: "10px",
    width: "100%",
    boxSizing: "border-box",
  },
  componente: {
    width: "100%",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  botonVolver: {
    padding: "6px 12px",
    fontSize: "14px",
    maxWidth: "120px",
    width: "auto",
    textAlign: "center",
    marginBottom: "20px",
  },
};

export default Home;