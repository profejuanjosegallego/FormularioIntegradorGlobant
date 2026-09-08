import { Routes, Route } from 'react-router-dom'


import {Registro} from '../page/Registro/Registro'
import { Home } from '../page/Home/Home'
import { Espacio } from '../page/Espacio/Espacio'
import { Reserva } from '../page/Reserva/Reserva'

export function Router(){
    return(
        <>

            <Routes>
                <Route path="/" element={<Home/>} />
                <Route path="/registro" element={<Registro/>} />
                <Route path="/espacio" element={<Espacio/>} />
                <Route path="/reserva" element={<Reserva/>} />
            </Routes>

        </>
    )
}