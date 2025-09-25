import "../styles/registro.css";
import { Link } from "react-router-dom";

export default function Registro() {
  return (
    <main className="container container--wide">
      <div className="breadcrumb">
        <Link to="/dashboard" className="link">Inicio</Link>
        <span>›</span>
        <span>Registrar Paciente</span>
      </div>

      <h1 className="page-title">Historia clínica estomatológica</h1>
      <p className="page-hint">
        Los campos marcados con <span className="req">*</span> son obligatorios. (Wireframe sin funcionalidad.)
      </p>

      <form className="card form">
        {/* 1. Datos de identificación */}
        <fieldset>
          <legend>Datos de identificación</legend>
          <div className="grid-3">
            <div className="field">
              <label>Apellido paterno <span className="req">*</span></label>
              <input type="text" placeholder="García" />
            </div>
            <div className="field">
              <label>Apellido materno <span className="req">*</span></label>
              <input type="text" placeholder="Pérez" />
            </div>
            <div className="field">
              <label>Nombre(s) <span className="req">*</span></label>
              <input type="text" placeholder="Claudia Vanessa" />
            </div>

            <div className="field">
              <label>Género <span className="req">*</span></label>
              <div className="options">
                <label><input type="radio" name="genero" /> Masculino</label>
                <label><input type="radio" name="genero" /> Femenino</label>
              </div>
            </div>
            <div className="field">
              <label>Fecha de nacimiento <span className="req">*</span></label>
              <input type="date" />
            </div>
            <div className="field">
              <label>Edad</label>
              <input type="number" placeholder="Años" />
            </div>

            <div className="field">
              <label>Ocupación</label>
              <input type="text" placeholder="Oficio/Profesión" />
            </div>
            <div className="field">
              <label>Escolaridad</label>
              <input type="text" placeholder="Primaria / Secundaria / Lic." />
            </div>
            <div className="field">
              <label>Estado civil</label>
              <input type="text" placeholder="Soltero(a), Casado(a)..." />
            </div>
          </div>

          <div className="grid-3">
            <div className="field">
              <label>Teléfono <span className="req">*</span></label>
              <input type="tel" placeholder="981 123 4567" />
            </div>
            <div className="field">
              <label>Correo <span className="req">*</span></label>
              <input type="email" placeholder="nombre@correo.com" />
            </div>
            <div className="field">
              <label>CURP</label>
              <input type="text" placeholder="AAAA000000AAAAAA00" />
            </div>
          </div>
        </fieldset>

        {/* 2. Domicilio */}
        <fieldset>
          <legend>Domicilio</legend>
          <div className="grid-4">
            <div className="field"><label>Calle</label><input type="text" placeholder="Calle" /></div>
            <div className="field"><label>Núm. exterior</label><input type="text" placeholder="123" /></div>
            <div className="field"><label>Núm. interior</label><input type="text" placeholder="—" /></div>
            <div className="field"><label>Colonia</label><input type="text" placeholder="Centro" /></div>
            <div className="field"><label>CP</label><input type="text" placeholder="24000" /></div>
            <div className="field"><label>Mpio./Delegación</label><input type="text" placeholder="San Fco. de Campeche" /></div>
            <div className="field"><label>Ciudad</label><input type="text" placeholder="Campeche" /></div>
            <div className="field"><label>Estado</label><input type="text" placeholder="Campeche" /></div>
          </div>
        </fieldset>

        {/* 3. Última consulta */}
        <fieldset>
          <legend>Última consulta médica/odontológica</legend>
          <div className="grid-3">
            <div className="field">
              <label>Fecha</label>
              <input type="date" />
            </div>
            <div className="field full">
              <label>Motivo</label>
              <input type="text" placeholder="Motivo de la última consulta" />
            </div>
          </div>
        </fieldset>

        {/* 4. Antecedentes patológicos hereditarios */}
        <fieldset>
          <legend>Antecedentes patológicos hereditarios</legend>
          <div className="grid-2">
            <div className="field">
              <label>Padecimientos de familiares</label>
              <div className="stack">
                <label>Madre <input type="text" /></label>
                <label>Padre <input type="text" /></label>
                <label>Hermanos <input type="text" /></label>
                <label>Hijos <input type="text" /></label>
                <label>Esposo(a) <input type="text" /></label>
                <label>Tíos <input type="text" /></label>
                <label>Abuelos <input type="text" /></label>
              </div>
            </div>

            <div className="field">
              <label>Antecedentes personales patológicos</label>
              <div className="checks">
                <label><input type="checkbox" /> Enf. de transmisión sexual</label>
                <label><input type="checkbox" /> Enfermedades degenerativas</label>
                <label><input type="checkbox" /> Enfermedades neoplásicas</label>
                <label><input type="checkbox" /> Enfermedades congénitas</label>
                <label><input type="checkbox" /> Otras</label>
                <input type="text" placeholder="Especifique otras…" />
              </div>
            </div>
          </div>
        </fieldset>

        {/* 5. Antecedentes personales no patológicos */}
        <fieldset>
          <legend>Antecedentes personales no patológicos</legend>
          <div className="grid-3">
            <div className="field">
              <label>¿Con qué frecuencia se lava los dientes?</label>
              <select>
                <option>Selecciona…</option>
                <option>1 vez al día</option>
                <option>2 veces al día</option>
                <option>3 veces al día</option>
                <option>Ocasional</option>
              </select>
            </div>

            <div className="field">
              <label>¿Usa auxiliares de higiene bucal?</label>
              <div className="options">
                <label><input type="radio" name="aux" /> Sí</label>
                <label><input type="radio" name="aux" /> No</label>
              </div>
              <input type="text" placeholder="¿Cuáles? Hilo dental, enjuague…" />
            </div>

            <div className="field">
              <label>¿Consume golosinas entre comidas?</label>
              <div className="options">
                <label><input type="radio" name="golosinas" /> Sí</label>
                <label><input type="radio" name="golosinas" /> No</label>
              </div>
            </div>

            <div className="field">
              <label>Grupo sanguíneo</label>
              <select>
                <option>Selecciona…</option>
                <option>A</option><option>B</option><option>AB</option><option>O</option>
              </select>
            </div>
            <div className="field">
              <label>Factor Rh</label>
              <select>
                <option>Selecciona…</option>
                <option>Positivo (+)</option>
                <option>Negativo (−)</option>
              </select>
            </div>

            <div className="field">
              <label>Cartilla de vacunación</label>
              <div className="options">
                <label><input type="radio" name="cartilla" /> Sí</label>
                <label><input type="radio" name="cartilla" /> No</label>
              </div>
            </div>

            <div className="field">
              <label>Esquema de vacunación</label>
              <div className="options">
                <label><input type="radio" name="esquema" /> Completo</label>
                <label><input type="radio" name="esquema" /> Incompleto</label>
              </div>
              {/* NUEVO: especificar cuál falta */}
              <input type="text" placeholder="Especifique cuál falta (p. ej., Td, HepB…)" />
            </div>

            <div className="field">
              <label>Adicciones</label>
              <div className="options">
                <label><input type="checkbox" /> Tabaco</label>
                <label><input type="checkbox" /> Alcohol</label>
              </div>
            </div>
          </div>
        </fieldset>

        {/* 6. Antecedentes alérgicos (detallado) */}
        <fieldset>
          <legend>Antecedentes alérgicos</legend>
          <div className="grid-3">
            <div className="field">
              <label>Antibióticos</label>
              <input type="text" placeholder="—" />
              <label className="mt8">Analgésicos</label>
              <input type="text" placeholder="—" />
            </div>

            <div className="field">
              <label>Anestésicos</label>
              <input type="text" placeholder="—" />
              <label className="mt8">Alimentos</label>
              <input type="text" placeholder="—" />
            </div>

            <div className="field">
              <label>Especifique</label>
              <input type="text" placeholder="Otra alergia / reacción" />
            </div>
          </div>
        </fieldset>

        {/* 7. Hospitalizaciones */}
        <fieldset>
          <legend>Hospitalizaciones</legend>
          <div className="grid-3">
            <div className="field">
              <label>¿Ha sido hospitalizado?</label>
              <div className="options">
                <label><input type="radio" name="hosp" /> Sí</label>
                <label><input type="radio" name="hosp" /> No</label>
              </div>
            </div>
            <div className="field">
              <label>Fecha</label>
              <input type="date" />
            </div>
            <div className="field">
              <label>Motivo</label>
              <input type="text" placeholder="—" />
            </div>
          </div>
        </fieldset>

        {/* 8. Padecimiento actual */}
        <fieldset>
          <legend>Padecimiento actual</legend>
          <textarea rows="3" placeholder="Describir motivo principal de consulta y evolución."></textarea>
        </fieldset>

        {/* 9. Signos vitales */}
        <fieldset>
          <legend>Signos vitales</legend>
          <div className="vitals">
            <label>Peso (kg) <input type="number" step="0.1" /></label>
            <label>Talla (cm) <input type="number" /></label>
            <label>Frecuencia cardiaca (lpm) <input type="number" /></label>
            <label>Tensión arterial (mmHg) <input type="text" placeholder="120/80" /></label>
            <label>Frecuencia respiratoria (rpm) <input type="number" /></label>
            <label>Temperatura (°C) <input type="number" step="0.1" /></label>
          </div>
        </fieldset>

      {/* 10. Exploración de cabeza y cuello */}
<fieldset>
  <legend>Exploración de cabeza y cuello</legend>

  <div className="grid-3">
    <div className="field">
      <label>Cabeza</label>
      <div className="options options-wrap">
        <label><input type="checkbox" /> Exostosis</label>
        <label><input type="checkbox" /> Endostosis</label>
      </div>
    </div>

    <div className="field">
      <label>Cráneo</label>
      <div className="options options-wrap">
        <label><input type="checkbox" /> Dolicocéfalo</label>
        <label><input type="checkbox" /> Mesocéfalo</label>
        <label><input type="checkbox" /> Braquicéfalo</label>
      </div>
    </div>

    <div className="field">
      <label>Cara</label>
      <div className="options options-wrap">
        <label><input type="checkbox" /> Asimetrías transversales</label>
        <label><input type="checkbox" /> Longitudinales</label>
      </div>
    </div>

    <div className="field">
      <label>Perfil</label>
      <div className="options options-wrap">
        <label><input type="checkbox" /> Cóncavo</label>
        <label><input type="checkbox" /> Convexo</label>
        <label><input type="checkbox" /> Recto</label>
      </div>
    </div>

    <div className="field">
      <label>Piel</label>
      <div className="options options-wrap">
        <label><input type="checkbox" /> Normal</label>
        <label><input type="checkbox" /> Pálida</label>
        <label><input type="checkbox" /> Cianótica</label>
        <label><input type="checkbox" /> Enrojecida</label>
      </div>
    </div>

    <div className="field">
      <label>Músculos</label>
      <div className="options options-wrap">
        <label><input type="checkbox" /> Hipotónicos</label>
        <label><input type="checkbox" /> Hipertónicos</label>
        <label><input type="checkbox" /> Espásticos</label>
      </div>
    </div>

    <div className="field">
      <label>Cuello — ¿Se palpa la cadena ganglionar?</label>
      <div className="options">
        <label><input type="radio" name="cadenaGanglionar" /> Sí</label>
        <label><input type="radio" name="cadenaGanglionar" /> No</label>
      </div>
    </div>

    <div className="field full">
      <label>Otros</label>
      <input type="text" placeholder="Observaciones adicionales…" />
    </div>
  </div>
</fieldset>

{/* 11. Exploración del aparato estomatognático — Articulación temporomandibular */}
<fieldset>
  <legend>Exploración del aparato estomatognático — Articulación temporomandibular</legend>

  <div className="table-wrap">
    <table className="matrix">
      <thead>
        <tr>
          <th>Ítem</th>
          <th>Sí</th>
          <th>No</th>
          <th style={{width:'22%'}}>Lateralidad</th>
          <th>Sí (apertura)</th>
          <th>No (apertura)</th>
        </tr>
      </thead>
      <tbody>
        {[
          "Ruidos",
          "Chasquidos",
          "Crepitación",
          "Dificultad para abrir la boca",
          "Dolor a la abertura o movimientos de lateralidad",
          "Fatiga o dolor muscular",
          "Disminución de la abertura",
          "Desviación al abrir/cerrar"
        ].map((item, idx) => (
          <tr key={idx}>
            <td>{item}</td>
            <td><input type="radio" name={`atm-${idx}-sn`} /></td>
            <td><input type="radio" name={`atm-${idx}-sn`} /></td>
            <td>
              <input
                type="text"
                placeholder="Izquierda / Derecha / Bilateral"
                className="input"
              />
            </td>
            <td><input type="radio" name={`atm-${idx}-ap`} /></td>
            <td><input type="radio" name={`atm-${idx}-ap`} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</fieldset>

{/* 12. Cavidad oral */}
<fieldset>
  <legend>Cavidad oral</legend>
  <div className="stack stack-lines">
    <label>Labio <input type="text" /></label>
    <label>Comisuras <input type="text" /></label>
    <label>Carrillos <input type="text" /></label>
    <label>Fondo de saco <input type="text" /></label>
    <label>Frenillos <input type="text" /></label>
    <label>Paladar <input type="text" /></label>
    <label>Lengua <input type="text" /></label>
    <label>Piso de la boca <input type="text" /></label>
    <label>Dientes <input type="text" /></label>
    <label>Encía <input type="text" /></label>
  </div>
</fieldset>


        {/* Acciones */}
        <div className="form-actions">
          <Link to="/dashboard" className="btn ghost">Cancelar</Link>
          <button type="button" className="btn primary">Guardar</button>
        </div>
      </form>

      <p className="note">Este formulario es un wireframe; los controles no guardan información.</p>
    </main>
  );
}
