// src/pages/Dashboard.jsx
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { logout } from "../services/script";
import "../styles/dashboard.css";

export default function Dashboard() {
  const nav = useNavigate();
  const [query, setQuery] = useState("");
  const [pacientes, setPacientes] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleLogout = () => {
    logout();
    nav("/login", { replace: true });
  };

  // Cargar el JSON una sola vez
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/data/pacientes.json");
        const data = await res.json();
        setPacientes(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("Error cargando pacientes.json", e);
        setPacientes([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Filtrado local por nombre, teléfono o ID
  const resultados = pacientes.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.nombre.toLowerCase().includes(q) ||
      String(p.telefono).includes(q) ||
      String(p.id).includes(q)
    );
  });

  return (
    <>
      {/* ===== Header ===== */}
      <header>
        <div className="logo">
          <div className="logo-badge">CD</div>
          <div>
            <p className="font-semibold">ClauDent</p>
            <p className="text-xs">Consultorio Dental</p>
          </div>
        </div>
        <nav>
          <Link to="/registro" className="primary">Registrar paciente</Link>
          <a href="#buscar" className="secondary">Buscar</a>
          <Link to="/catalogo" className="secondary">Catálogo</Link>
          <Link to="/cotizacion" className="secondary">Cotizaciones</Link>
        </nav>
      </header>

      {/* ===== Main ===== */}
      <main>
        {/* Search */}
        <section className="search-box" id="buscar">
          <input
            placeholder="Nombre, apellidos, teléfono, correo…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button onClick={() => { /* ya filtra en vivo */ }}>Buscar</button>
        </section>

        {/* KPI Cards */}
        <section className="kpi-row">
          <div className="card">
            <h3>Pacientes totales</h3>
            <p className="value">{pacientes.length || "—"}</p>
            <p className="hint">Conteo general</p>
          </div>
          <div className="card">
            <h3>Atendidos esta semana</h3>
            <p className="value">—</p>
            <p className="hint">Últimos 7 días</p>
          </div>
          <div className="card">
            <h3>Búsquedas recientes</h3>
            <p className="value">≤ 5</p>
            <p className="hint">Historial local</p>
          </div>
          <div className="card">
            <h3>Archivos adjuntos</h3>
            <p className="value">—</p>
            <p className="hint">Imagen/PDF/DOCX</p>
          </div>
        </section>

        {/* Promo */}
        <section className="promo">
          <div>
            <h4>✨ Promos del mes</h4>
            <p>Limpieza $350 · Resinas 1x$500 · 2x$800 · 3x$1000</p>
            <Link to="/catalogo" className="secondary">Catálogo</Link>
          </div>
        </section>

        {/* Tabla (mismo diseño) */}
        <section className="card">
          <h3>Pacientes recientes</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Teléfono</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr><td colSpan="5">Cargando…</td></tr>
              )}

              {!loading && resultados.length === 0 && (
                <tr><td colSpan="5">No se encontraron pacientes</td></tr>
              )}

              {!loading && resultados.map((p) => (
                <tr key={p.id}>
                  <td>#{p.id}</td>
                  <td>{p.nombre}</td>
                  <td>{p.telefono}</td>
                  <td><span className="badge">{p.estado}</span></td>
                  <td>
                    <Link to="/ficha">Ficha</Link>
                    <Link to="/entrada">+ Entrada</Link>
                    <Link to="/odontograma" className="link">🦷 Abrir odontograma</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>

      <footer>
        <p>Wireframe de UI — Solo enlaces, sin lógica.</p>
        <button
          type="button"
          onClick={handleLogout}
          className="btn btn-primary"
          style={{ marginTop: 8 }}
        >
          Cerrar sesión
        </button>
      </footer>
    </>
  );
}
