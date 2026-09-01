import {Routes, Route, Link} from 'react-router-dom'


import {Registro} from '../page/Registro/Registro'
import {Home} from '../page/Home/Home'

export function Router(){
    return(
        <>

            <Routes>
                <Route path="/" element={<Home/>} />
                <Route path="/registro" element={<Registro/>} />
            </Routes>

        </>
    )
}