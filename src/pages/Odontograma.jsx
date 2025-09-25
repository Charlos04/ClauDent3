// src/pages/Odontograma.jsx
import { Link } from 'react-router-dom'
import '../styles/odontograma.css'

export default function Odontograma() {
  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="logo">
          <div className="logo-badge">CD</div>
          <div>
            <p className="brand">ClauDent</p>
            <p className="brand-sub">Consultorio Dental</p>
          </div>
        </div>
        <nav className="nav">
          <Link to="/dashboard" className="btn secondary">Dashboard</Link>
          <Link to="/ficha" className="btn secondary">Ficha</Link>
          <Link to="/entrada" className="btn secondary">+ Entrada</Link>
          <Link to="/cotizacion" className="btn primary">Cotización</Link>
        </nav>
      </header>

      <main className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link className="link" to="/dashboard">Inicio</Link>
          <span>›</span>
          <Link className="link" to="/ficha">Ficha de Paciente</Link>
          <span>›</span>
          <span>Odontograma</span>
        </div>

        <h1 className="page-title">Odontograma</h1>
        <p className="page-hint">
          Vista esquemática de piezas permanentes (1–32). Diseño estático (sin funcionalidad).
        </p>

        <section className="grid-2">
          {/* Lienzo del odontograma */}
          <div className="card canvas">
            <div className="legend">
              <span className="tag sano">Sano</span>
              <span className="tag caries">Caries</span>
              <span className="tag restaurado">Restaurado</span>
              <span className="tag ausente">Ausente</span>
              <span className="tag tratamiento">En tratamiento</span>
            </div>

            {/* Arcada superior */}
            <div className="arc-title">Arcada superior</div>
            <div className="teeth-row">
              {/* 1–16 */}
              {/* Lado derecho (1–8) */}
              <div className="tooth sano"><span className="num">1</span></div>
              <div className="tooth sano"><span className="num">2</span></div>
              <div className="tooth caries"><span className="num">3</span></div>
              <div className="tooth restaurado"><span className="num">4</span></div>
              <div className="tooth sano"><span className="num">5</span></div>
              <div className="tooth sano"><span className="num">6</span></div>
              <div className="tooth tratamiento"><span className="num">7</span></div>
              <div className="tooth sano"><span className="num">8</span></div>
              {/* Lado izquierdo (9–16) */}
              <div className="tooth sano"><span className="num">9</span></div>
              <div className="tooth sano"><span className="num">10</span></div>
              <div className="tooth caries"><span className="num">11</span></div>
              <div className="tooth sano"><span className="num">12</span></div>
              <div className="tooth restaurado"><span className="num">13</span></div>
              <div className="tooth sano"><span className="num">14</span></div>
              <div className="tooth ausente"><span className="num">15</span></div>
              <div className="tooth sano"><span className="num">16</span></div>
            </div>

            <div className="midline">
              <div className="midline-label">Línea media</div>
            </div>

            {/* Arcada inferior */}
            <div className="arc-title">Arcada inferior</div>
            <div className="teeth-row">
              {/* 17–32 */}
              {/* Lado izquierdo (17–24) */}
              <div className="tooth sano"><span className="num">17</span></div>
              <div className="tooth sano"><span className="num">18</span></div>
              <div className="tooth tratamiento"><span className="num">19</span></div>
              <div className="tooth sano"><span className="num">20</span></div>
              <div className="tooth restaurado"><span className="num">21</span></div>
              <div className="tooth sano"><span className="num">22</span></div>
              <div className="tooth sano"><span className="num">23</span></div>
              <div className="tooth caries"><span className="num">24</span></div>
              {/* Lado derecho (25–32) */}
              <div className="tooth sano"><span className="num">25</span></div>
              <div className="tooth sano"><span className="num">26</span></div>
              <div className="tooth ausente"><span className="num">27</span></div>
              <div className="tooth sano"><span className="num">28</span></div>
              <div className="tooth caries"><span className="num">29</span></div>
              <div className="tooth sano"><span className="num">30</span></div>
              <div className="tooth restaurado"><span className="num">31</span></div>
              <div className="tooth sano"><span className="num">32</span></div>
            </div>

            {/* Notas rápidas */}
            <div className="notes card">
              <h3>Notas</h3>
              <p className="hint">Espacio para observaciones del odontograma (diseño, sin guardar).</p>
              <textarea
                rows={4}
                placeholder="Ej. Caries oclusal en 11; resina reciente en 4; ausente 15; tratamiento endo en 7."
              ></textarea>
              <div className="form-actions">
                <Link to="/ficha" className="btn ghost">Volver a Ficha</Link>
                <Link to="/cotizacion" className="btn secondary">Generar cotización</Link>
              </div>
            </div>
          </div>

          {/* Lateral */}
          <aside className="card side">
            <h3>Leyenda</h3>
            <ul className="legend-list">
              <li><span className="dot sano"></span>Sano</li>
              <li><span className="dot caries"></span>Caries</li>
              <li><span className="dot restaurado"></span>Restaurado</li>
              <li><span className="dot ausente"></span>Ausente</li>
              <li><span className="dot tratamiento"></span>En tratamiento</li>
            </ul>

            <h3 style={{ marginTop: '1rem' }}>Accesos</h3>
            <ul className="shortcuts">
              <li><Link className="link" to="/ficha">Volver a Ficha</Link></li>
              <li><Link className="link" to="/entrada">➕ Nueva entrada</Link></li>
              <li><Link className="link" to="/cotizacion">🧾 Generar cotización</Link></li>
              <li><Link className="link" to="/registro">✏️ Editar datos</Link></li>
            </ul>

          {/* Leyenda de códigos odontograma */}
<section className="card legend-codes">
  <h3>Leyenda de códigos</h3>

{/* Leyenda de códigos odontograma */}
<section className="card legend-codes">
  <h3>Leyenda de códigos</h3>

  <div className="codes-grid">
    <ul className="codes">
      <li><strong>0.</strong> Sano</li>
      <li><strong>1.</strong> Con caries</li>
      <li><strong>2.</strong> Obturado con caries</li>
      <li><strong>3.</strong> Obturado sin caries</li>
      <li><strong>4.</strong> Perdido como resultado por caries</li>
      <li><strong>5.</strong> Perdido por cualquier otro motivo</li>
      <li><strong>6.</strong> Fisura obturada</li>
      <li><strong>7.</strong> Soporte de puente, corona, funda o implante</li>
      <li><strong>8.</strong> Diente sin erupcionar</li>
    </ul>

    <ul className="codes">
      <li><strong>9.</strong> No registrado</li>
      <li><strong>T.</strong> Traumatismo (fractura)</li>
      <li><strong>11.</strong> Recesión gingival</li>
      <li><strong>12.</strong> Tratamiento de conductos</li>
      <li><strong>13.</strong> Instrumento separado en un conducto</li>
      <li><strong>14.</strong> Bolsas periodontales</li>
      <li><strong>15.</strong> Fluorosis</li>
      <li><strong>16.</strong> Alteraciones de forma, número, tamaño, textura, posición</li>
      <li><strong>17.</strong> Lesión endoperiodontal</li>
    </ul>
  </div>
</section>


  <div className="codes-extra">
    <span className="chip">T</span>
    <span>Traumatismo (fractura)</span>
  </div>
</section>





            <div className="note">
              <p>Este odontograma es un wireframe estático (no interactivo).</p>
            </div>
          </aside>
        </section>
      </main>

      <footer className="footer">
        <p>ClauDent · Odontograma</p>
      </footer>
    </>
  )
}
