import {useState} from 'react'

export function Registro(){


    let nombre="Formualrio de registro"

    const [datosFormulario,setDatosFormulario]=useState({
        nombre:"",
        correo:"",
        contraseña:"",
        rol:""
    })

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

        console.log("campo que estoy escirbiendo: ",nombreCaja)
        console.log("valor que escribieron: ", valorCaja)
        console.log("datos nuevos: ", nuevosDatosFormulario)

        //escribir mi avriable de estado del formulario
        setDatosFormulario(nuevosDatosFormulario)

        

    }

    return(

        <>

            <section className="container">
                <section className="row justify-content-center">
                    <section className="col-6">
                        <h1>{nombre}</h1>
                        <hr />

                        <form className="border rounded p-5 shadow">

                            <input 
                                type="text" 
                                className="form-control mb-3"
                                placeholder="Juan Jose Gallego Mesa"
                                id="nombres"
                                name="nombres"
                                value={datosFormulario.nombre}
                                onChange={manejarCambios}
                            />


                            <input type="email" className="form-control mb-3"/>
                            <input type="password" className="form-control mb-3"/>

                            <select className="form-select mb-3">
                                <option value="">Administrador</option>
                                <option value="">Inquilino</option>
                            </select>

                            <button className="btn btn-primary w-100">Enviar</button>

                        </form>

                        

                    </section>
                </section>
           </section>

        </>
    )

}