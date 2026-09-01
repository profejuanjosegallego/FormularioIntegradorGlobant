import {useNavigate} from 'react-router-dom'


export function Home() {

    const navegar=useNavigate()

    function irAlRegistro(){
        navegar("/registro")
    }

    return (
        <>
            {/* Hero */}
            <section className="bg-light">
                <div className="container py-5">
                    <div className="row align-items-center g-5">

                        <div className="col-lg-6">
                            <span className="badge bg-primary mb-3">
                                Paseo de San Francisco
                            </span>

                            <h1 className="display-4 fw-bold text-dark">
                                Gestión de turnos fácil y organizada
                            </h1>

                            <p className="lead text-secondary mt-3">
                                Administra los turnos, espacios y servicios de
                                nuestra unidad residencial de una manera rápida,
                                sencilla y segura.
                            </p>

                            <div className="d-flex gap-2 mt-4">
                                <button className="btn btn-primary btn-lg">
                                    Iniciar Sesion
                                </button>

                                <button 
                                    className="btn btn-outline-secondary btn-lg"
                                    onClick={irAlRegistro}
                                >
                                    Registrarme
                                </button>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <img
                                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=80"
                                className="img-fluid rounded-4 shadow"
                                alt="Unidad residencial"
                            />
                        </div>

                    </div>
                </div>
            </section>

            {/* Servicios */}
            <section className="container py-5">

                <div className="text-center mb-5">
                    <h2 className="fw-bold">¿Qué puedes hacer?</h2>
                    <p className="text-secondary">
                        Todo lo que necesitas para gestionar tus turnos
                    </p>
                </div>

                <div className="row g-4">

                    <div className="col-md-4">
                        <div className="card h-100 border-0 shadow-sm rounded-4">
                            <img
                                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80"
                                className="card-img-top rounded-top-4"
                                alt="Espacios comunes"
                            />

                            <div className="card-body p-4">
                                <h5 className="fw-bold">
                                    Reservar espacios
                                </h5>

                                <p className="text-secondary">
                                    Consulta la disponibilidad y solicita
                                    turnos para los espacios comunes de la
                                    unidad.
                                </p>

                                <button className="btn btn-outline-primary">
                                    Reservar
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card h-100 border-0 shadow-sm rounded-4">
                            <img
                                src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80"
                                className="card-img-top rounded-top-4"
                                alt="Zona social"
                            />

                            <div className="card-body p-4">
                                <h5 className="fw-bold">
                                    Consultar turnos
                                </h5>

                                <p className="text-secondary">
                                    Revisa tus reservas actuales y consulta
                                    fácilmente las fechas y horarios.
                                </p>

                                <button className="btn btn-outline-primary">
                                    Mis turnos
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card h-100 border-0 shadow-sm rounded-4">
                            <img
                                src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80"
                                className="card-img-top rounded-top-4"
                                alt="Residencia"
                            />

                            <div className="card-body p-4">
                                <h5 className="fw-bold">
                                    Disponibilidad
                                </h5>

                                <p className="text-secondary">
                                    Consulta rápidamente los horarios
                                    disponibles antes de realizar una reserva.
                                </p>

                                <button className="btn btn-outline-primary">
                                    Ver disponibilidad
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* Información */}
            <section className="bg-primary text-white">
                <div className="container py-5">

                    <div className="row align-items-center">

                        <div className="col-md-8">
                            <h2 className="fw-bold">
                                Bienvenido a Paseo de San Francisco
                            </h2>

                            <p className="mb-0">
                                Una plataforma pensada para facilitar la
                                organización y el uso de los espacios de
                                nuestra unidad residencial.
                            </p>
                        </div>

                        <div className="col-md-4 text-md-end mt-4 mt-md-0">
                            <button className="btn btn-light btn-lg">
                                Comenzar
                            </button>
                        </div>

                    </div>

                </div>
            </section>

            {/* Footer */}
            <footer className="bg-dark text-white">
                <div className="container py-4">

                    <div className="row">

                        <div className="col-md-6">
                            <h5 className="fw-bold">
                                Paseo de San Francisco
                            </h5>

                            <p className="text-secondary mb-0">
                                Sistema de gestión de turnos residencial.
                            </p>
                        </div>

                        <div className="col-md-6 text-md-end mt-3 mt-md-0">
                            <small className="text-secondary">
                                © 2026 Paseo de San Francisco
                            </small>
                        </div>

                    </div>

                </div>
            </footer>
        </>
    );
}