import { useState } from 'react'
import { Link } from 'react-router-dom'

export function Registro(){
    const [enviado, setEnviado] = useState(false)

    const [datosFormulario,setDatosFormulario]=useState({
        nombre:"",
        correo:"",
        contrasena:"",
        rol:""
    })

    const [errores,setErrores]=useState({})

    function manejarCambios(evento){

        const nombreCaja = evento.target.name
        const valorCaja = evento.target.value
        const nuevosDatosFormulario = {
            ...datosFormulario,
            [nombreCaja]:valorCaja
        }
        setDatosFormulario(nuevosDatosFormulario)
        setErrores((erroresAnteriores) => ({
            ...erroresAnteriores,
            [nombreCaja]: validarCampo(nombreCaja, valorCaja)
        }))
        setEnviado(false)
    }

    function validarCampo(nombreCaja,valorCaja){

        if(nombreCaja === "nombre"){
            if(valorCaja.trim() === ""){
                return "El nombre es obligatorio"
            }
            if(valorCaja.trim().length <= 3){
                return "El nombre debe tener al menos 4 caracteres"
            }
        }
        if(nombreCaja === "correo"){
            if(valorCaja.trim() === ""){
                return "El correo es obligatorio"
            }
            if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valorCaja)){
                return "El correo no es válido"
            }
        }
        if(nombreCaja === "contrasena"){
            if(valorCaja.trim() === ""){
                return "La contraseña es obligatoria"
            }
            if(valorCaja.trim().length < 7){
                return "La contraseña debe tener al menos 6 caracteres"
            }
        }

        if(nombreCaja === "rol" && valorCaja.trim() === ""){
                return "El rol es obligatorio"
        }
        return ""
    }

    function validarFormulario(datos){
        let nuevosErrores={}
        Object.keys(datos).forEach(function(nombreCaja){
            const mensaje = validarCampo(nombreCaja, datos[nombreCaja])
            if(mensaje){
                nuevosErrores[nombreCaja]=mensaje
            }
        })
        return nuevosErrores
    }

    function manejarEnvio(evento){
        evento.preventDefault()
        let nuevosErrores=validarFormulario(datosFormulario)
        setErrores(nuevosErrores)

        if(Object.keys(nuevosErrores).length === 0){
            setEnviado(true)
        }
    }

    return(

        <main className="registration-page">
            <div className="registration-shell">
                <Link className="back-link" to="/">← Volver a explorar</Link>
                <div className="registration-heading">
                    <span className="eyebrow">Tu próxima salida empieza aquí</span>
                    <h1>Reserva tu lugar en la ruta</h1>
                    <p>Déjanos tus datos y te ayudaremos a elegir una aventura a tu medida.</p>
                </div>
                <form className="registration-form" onSubmit={manejarEnvio} noValidate>
                    <label>Nombre completo
                        <input type="text" name="nombre" placeholder="Juan José Gallego Mesa" value={datosFormulario.nombre} onChange={manejarCambios} />
                        {errores.nombre && <small>{errores.nombre}</small>}
                    </label>
                    <label>Correo electrónico
                        <input type="email" name="correo" placeholder="juan@correo.com" value={datosFormulario.correo} onChange={manejarCambios} />
                        {errores.correo && <small>{errores.correo}</small>}
                    </label>
                    <label>Contraseña
                        <input type="password" name="contrasena" placeholder="Mínimo 7 caracteres" value={datosFormulario.contrasena} onChange={manejarCambios} />
                        {errores.contrasena && <small>{errores.contrasena}</small>}
                    </label>
                    <label>¿Qué experiencia buscas?
                        <select name="rol" value={datosFormulario.rol} onChange={manejarCambios}>
                            <option value="">Selecciona una opción</option>
                            <option value="explorador">Explorador de rutas</option>
                            <option value="guia">Guía de aventura</option>
                        </select>
                        {errores.rol && <small>{errores.rol}</small>}
                    </label>
                    <button type="submit">Crear mi perfil</button>
                    {enviado && <p className="success-message">Perfil creado. Pronto te contactaremos con una ruta recomendada.</p>}
                </form>
            </div>
        </main>
    )
}
