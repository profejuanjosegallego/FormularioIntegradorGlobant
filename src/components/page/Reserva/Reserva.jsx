import { useState } from 'react'
import { Link } from 'react-router-dom'

export function Reserva() {
    const [formulario, setFormulario] = useState({ ruta: '', fecha: '', personas: '1' })
    const [confirmada, setConfirmada] = useState(false)

    function manejarCambio(evento) {
        setFormulario({ ...formulario, [evento.target.name]: evento.target.value })
        setConfirmada(false)
    }

    function manejarEnvio(evento) {
        evento.preventDefault()
        setConfirmada(true)
    }

    return (
        <main className="registration-page">
            <div className="registration-shell">
                <Link className="back-link" to="/">← Volver a explorar</Link>
                <div className="registration-heading">
                    <span className="eyebrow">Planifica sin prisa</span>
                    <h1>Reserva tu próxima salida</h1>
                    <p>Elige una ruta, guarda la fecha y prepárate para desconectarte.</p>
                </div>
                <form className="registration-form" onSubmit={manejarEnvio}>
                    <label>Ruta
                        <select required name="ruta" value={formulario.ruta} onChange={manejarCambio}>
                            <option value="">Selecciona una ruta</option>
                            <option value="amanecer">Mirador del amanecer</option>
                            <option value="cascada">Cascada escondida</option>
                            <option value="bosque">Sendero del bosque nublado</option>
                        </select>
                    </label>
                    <label>Fecha de aventura
                        <input required type="date" name="fecha" value={formulario.fecha} onChange={manejarCambio} />
                    </label>
                    <label>Personas
                        <input required min="1" max="12" type="number" name="personas" value={formulario.personas} onChange={manejarCambio} />
                    </label>
                    <button type="submit">Confirmar reserva</button>
                    {confirmada && <p className="success-message">Reserva confirmada. Te esperamos en el punto de encuentro.</p>}
                </form>
            </div>
        </main>
    )
}
