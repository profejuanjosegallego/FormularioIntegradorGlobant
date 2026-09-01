import {useState} from 'react'
import {useNavigate} from 'react-router-dom'

export function Registro(){


    let nombre="Formualrio de registro"

    const [datosFormulario,setDatosFormulario]=useState({
        nombres:"",
        correo:"",
        contraseña:"",
        rol:""
    })

    const [errores, setErrores]= useState({})

    function manejarCambios(evento){
        //necesito saber que caja esta sufriendo cambios
        let nombreCaja=evento.target.name
        //necesito saber cual es el valor que escribieron en la caja
        let valorCaja=evento.target.value
        //centralizamos los datos escritos en un anueva variable

        let nuevosDatosFormulario={
            ...datosFormulario,
            [nombreCaja]:valorCaja
        }
        //escribir mi variable de estado del formulario
        setDatosFormulario(nuevosDatosFormulario)


        setErrores({
            ...errores,
            [nombreCaja]:validarCampo(nombreCaja,valorCaja)
        })

    }

    function validarCampo(nombreCaja,valorCaja){

        if(nombreCaja=="nombres"){
            if(valorCaja.trim()==""){
                return "el nombre es obligatorio"
            }
            if(valorCaja.trim().length<=3){
                return "el nombre debe tener minimo 4 caracteres"
            }

        }

        if(nombreCaja=="correo"){
             if(valorCaja.trim()==""){
                return "el correo es obligatorio"
            }
        }

        if(nombreCaja=="rol"){
             if(valorCaja.trim()==""){
                return "Debes seleccionar un rol"
            }

        }
    }

    function validarFormulario(datos){
        let nuevosErrores={}
        Object.keys(datos).forEach(function(nombreCaja){
            let mensaje=validarCampo(nombreCaja,datos[nombreCaja])
            if(mensaje!=""){
                nuevosErrores[nombreCaja]=mensaje
            }
        })
        return nuevosErrores

    }

    function manejarEnvio(evento){
        evento.preventDefault()
        let nuevosErrores=validarFormulario(datosFormulario)
        setErrores(nuevosErrores)

        if(Object.keys(nuevosErrores).length>0){
            console.log("formulario invalido",nuevosErrores)
        }
    }
     

    
    return(

        <>

            <section className="container py-5">
                <section className="row justify-content-center">
                    <section className="col-12 col-md-8 col-lg-6">

                        <div className="text-center mb-4">
                            <span className="badge bg-primary px-3 py-2 mb-3">
                                Paseo de San Francisco
                            </span>

                            <h1 className="fw-bold text-dark">
                                {nombre}
                            </h1>

                            <p className="text-secondary">
                                Crea tu cuenta para gestionar tus turnos
                                y reservas.
                            </p>
                        </div>

                        <form 
                            className="bg-white border-0 rounded-4 p-4 p-md-5 shadow"
                            onSubmit={manejarEnvio}
                        >

                            <div className="mb-3">
                                <label className="form-label fw-semibold">
                                    Nombre completo
                                </label>

                                <input 
                                    type="text" 
                                    className="form-control form-control-lg"
                                    placeholder="Juan Jose Gallego Mesa"
                                    id="nombres"
                                    name="nombres"
                                    value={datosFormulario.nombre}
                                    onChange={manejarCambios}
                                />
                            </div>


                            <div className="mb-3">
                                <label className="form-label fw-semibold">
                                    Correo electrónico
                                </label>

                                <input 
                                    type="email" 
                                    className="form-control form-control-lg"
                                    placeholder="ejemplo@correo.com"
                                />
                            </div>


                            <div className="mb-3">
                                <label className="form-label fw-semibold">
                                    Contraseña
                                </label>

                                <input 
                                    type="password" 
                                    className="form-control form-control-lg"
                                    placeholder="Ingresa tu contraseña"
                                />
                            </div>


                            <div className="mb-4">
                                <label className="form-label fw-semibold">
                                    Tipo de usuario
                                </label>

                                <select className="form-select form-select-lg">
                                    <option value="">
                                        Selecciona un rol
                                    </option>

                                    <option value="">
                                        Administrador
                                    </option>

                                    <option value="">
                                        Inquilino
                                    </option>
                                </select>
                            </div>


                            <button className="btn btn-primary btn-lg w-100">
                                Crear cuenta
                            </button>

                            <div className="text-center mt-4">
                                <small className="text-secondary">
                                    ¿Ya tienes una cuenta? 
                                    <a href="#" className="text-primary text-decoration-none ms-1">
                                        Inicia sesión
                                    </a>
                                </small>
                            </div>

                        </form>

                    </section>
                </section>
            </section>

        </>
    )

}