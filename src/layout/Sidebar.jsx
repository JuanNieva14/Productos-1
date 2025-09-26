
import { Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    `nav-link py-2 px-3 rounded-2 ${isActive
      ? "fw-semibold bg-primary-subtle text-primary-emphasis"
      : "text-secondary"}`;

  return (
    <Nav className="flex-column p-3 gap-1">
      <NavLink to="/agregar-producto" className={linkClass}>
        Agregar producto
      </NavLink>
      <NavLink to="/modificar-producto" className={linkClass}>
        Modificar producto
      </NavLink>
      <NavLink to="/eliminar-producto" className={linkClass}>
        Eliminar producto
      </NavLink>
      <NavLink to="/listar-productos" className={linkClass}>
        Listar productos
      </NavLink>
    </Nav>
  );
}
