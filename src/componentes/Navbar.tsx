import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "10px" }}>
            <Link to="/inicio">Inicio</Link>
            <Link to="/fotos">Fotos</Link>
            <Link to="/contacto">Contacto</Link>
            <Link to="/news">News</Link>
            <Link to="/news/jefatura">Jefatura</Link>
            <Link to="/news/igualdad">Igualdad</Link>
            <Link to="/ListarMarvel">Marvel</Link>
            <Link to="/ListarDC">DC Comics</Link>
          </nav>
  );
};