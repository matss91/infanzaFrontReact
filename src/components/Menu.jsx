import { useNavigate } from "react-router-dom";

function Menu() {
  const navigate = useNavigate();

  const handleChange = (e) => {
    navigate(e.target.value);
  };

  return (
    <select className="menu" onChange={handleChange} defaultValue="">
      <option value="" disabled hidden>
        Categorías
      </option>
      <option value="/vehiculos">Vehículos</option>
      <option value="/juegos">Juegos de Mesa</option>
      <option value="/aire-libre">Aire Libre</option>
      <option value="/mochilas">Mochilas</option>
      <option value="/muñecos">Muñecos</option>
      <option value="/carritos">Carritos de bebé</option>
      <option value="/bebes">Bebés de juguete</option>
    </select>
  );
}

export default Menu;