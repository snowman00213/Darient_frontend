import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div>
      <header className="header">
        <div className="brand">Reservas Coworking</div>
        <nav className="nav">
          <NavLink
            to="/espacios"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Espacios
          </NavLink>
          <NavLink
            to="/reservas"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Reservas
          </NavLink>
          <NavLink
            to="/reservas/nueva"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Nueva reserva
          </NavLink>
          <NavLink
            to="/admin/telemetria"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Admin (bonus)
          </NavLink>
        </nav>
      </header>

      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}
