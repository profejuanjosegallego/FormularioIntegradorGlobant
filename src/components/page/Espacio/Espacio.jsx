import { useState } from 'react'
import { Link } from 'react-router-dom'

const initialForm = { nombre: '', zona: '', dificultad: '', cupos: '' }

export function Espacio() {
    const [formulario, setFormulario] = useState(initialForm)
    const [enviado, setEnviado] = useState(false)

    function manejarCambio(evento) {
        setFormulario({ ...formulario, [evento.target.name]: evento.target.value })
        setEnviado(false)
    }

    function manejarEnvio(evento) {
        evento.preventDefault()
        setEnviado(true)
        setFormulario(initialForm)
    }

    return (
        <main className="registration-page">
            <div className="registration-shell wide-shell">
                <Link className="back-link" to="/">← Volver a explorar</Link>
                <div className="registration-heading">
                    <span className="eyebrow">Para quienes conocen el camino</span>
                    <h1>Publica una nueva ruta</h1>
                    <p>Comparte un espacio de aventura para que la comunidad lo descubra.</p>
                </div>
                <form className="registration-form" onSubmit={manejarEnvio}>
                    <label>Nombre de la ruta
                        <input required name="nombre" value={formulario.nombre} onChange={manejarCambio} placeholder="Cascada Escondida" />
                    </label>
                    <label>Zona o punto de encuentro
                        <input required name="zona" value={formulario.zona} onChange={manejarCambio} placeholder="Sierra Nevada, sector norte" />
                    </label>
                    <label>Nivel de dificultad
                        <select required name="dificultad" value={formulario.dificultad} onChange={manejarCambio}>
                            <option value="">Selecciona un nivel</option>
                            <option value="facil">Suave</option>
                            <option value="media">Moderada</option>
                            <option value="alta">Desafiante</option>
                        </select>
                    </label>
                    <label>Cupos disponibles
                        <input required min="1" type="number" name="cupos" value={formulario.cupos} onChange={manejarCambio} placeholder="12" />
                    </label>
                    <button type="submit">Publicar ruta</button>
                    {enviado && <p className="success-message">Ruta publicada. Ya está lista para recibir exploradores.</p>}
                </form>
            </div>
        </main>
    )
}
