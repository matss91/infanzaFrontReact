import { useState } from "react";
import "../Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => {
    setOpen(!open);
  };

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <nav className="nav">
      <div className="nav-container">
        
 <img src="/infanza (1).jpg" alt="inicio" className="menu-icon" />
        <button className="menu-toggle" onClick={toggleMenu}>
          
          ☰
        </button>

        <ul className={`menu ${open ? "active" : ""}`}>
         
          <li><a href="/" onClick={closeMenu}> Inicio</a></li>
          <li><a href="vehiculos" onClick={closeMenu}>vehiculos</a></li>
          <li><a href="juegos" onClick={closeMenu}>juegos</a></li>
          <li><a href="aire-libre" onClick={closeMenu}>aire-libre</a></li>
          <li><a href="mochilas" onClick={closeMenu}>mochilas</a></li>
          <li><a href="muñecos" onClick={closeMenu}>muñecos</a></li>
          <li><a href="bebes" onClick={closeMenu}>bebes</a></li>
          <li><a href="carritos" onClick={closeMenu}>carritos de bebe</a></li>
        </ul>
      </div>
    </nav>
  );
}


