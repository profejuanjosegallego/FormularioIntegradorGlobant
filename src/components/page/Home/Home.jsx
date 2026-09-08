import {useEffect, useState} from 'react'
import { Link } from 'react-router-dom'
import {useNavigate} from 'react-router-dom'

const slides = [
    {src: 'https://img.magnific.com/foto-gratis/senderismo-montanas-al-atardecer-verano_651396-3483.jpg?semt=ais_hybrid&w=740&q=80', title: 'Senderismo por montañas', text: 'Explora rutas y conoce nuevas cumbres.'},
    {src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1400&q=80&auto=format&fit=crop', title: 'Trail running', text: 'Corre por senderos y mejora tu rendimiento.'},
    {src: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=1400&q=80&auto=format&fit=crop', title: 'Escalada', text: 'Vive la adrenalina en paredes naturales.'}
]

export function Home(){

    const navegar = useNavigate()

    function irAlRegistro(){
        navegar('/registro')
    }

    const [index, setIndex] = useState(0)

    useEffect(()=>{
        const t = setInterval(()=>{
            setIndex(i=> (i+1) % slides.length)
        }, 4500)
        return ()=> clearInterval(t)
    },[])

    return (
        <main style={styles.page}>

            <section style={styles.hero}>
                <img src={slides[index].src} alt={slides[index].title} style={styles.heroImg} />
                <div style={styles.heroOverlay}>
                    <h1 style={styles.heroTitle}>Aventuras al aire libre</h1>
                    <p style={styles.heroSubtitle}>{slides[index].title} — {slides[index].text}</p>
                    <div style={styles.ctaRow}>
                        <Link to="/registro" style={styles.ctaPrimary}>Ir al registro</Link>
                        <button onClick={irAlRegistro} style={styles.ctaGhost}>Ir a la reserva </button>
                        <a href="#actividades" style={styles.ctaGhost}>Ver actividades</a>
                    </div>
                </div>
                <div style={styles.indicators}>
                    {slides.map((s,i)=> (
                        <button key={i} onClick={()=>setIndex(i)} aria-label={`Slide ${i+1}`} style={{...styles.indicator, opacity: i===index?1:0.4}} />
                    ))}
                </div>
            </section>

            <section id="actividades" style={styles.gridSection}>
                <h2 style={styles.sectionTitle}>Actividades</h2>
                <div style={styles.grid}>
                    <article style={styles.card}>
                        <img src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=60&auto=format&fit=crop" alt="Senderismo" style={styles.cardImg} />
                        <h3 style={styles.cardTitle}>Senderismo</h3>
                        <p style={styles.cardText}>Rutas guiadas y niveles para todos.</p>
                        <Link to="/reserva" style={styles.cardBtn}>Reservar ruta</Link>
                    </article>

                    <article style={styles.card}>
                        <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=60&auto=format&fit=crop" alt="Trail" style={styles.cardImg} />
                        <h3 style={styles.cardTitle}>Trail Running</h3>
                        <p style={styles.cardText}>Carreras por senderos y encuentros.</p>
                        <Link to="/reserva" style={styles.cardBtn}>Reservar ruta</Link>
                    </article>

                    <article style={styles.card}>
                        <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=60&auto=format&fit=crop" alt="Escalada" style={styles.cardImg} />
                        <h3 style={styles.cardTitle}>Escalada</h3>
                        <p style={styles.cardText}>Talleres y salidas a roca natural.</p>
                        <Link to="/reserva" style={styles.cardBtn}>Reservar ruta</Link>
                    </article>

                    <article style={styles.card}>
                        <img src="https://p2.piqsels.com/preview/873/107/605/kayaking-canoing-lakes-streams.jpg" alt="Kayak" style={styles.cardImg} />
                        <h3 style={styles.cardTitle}>Kayak & Aventura</h3>
                        <p style={styles.cardText}>Ríos y lagos para remar con seguridad.</p>
                        <Link to="/reserva" style={styles.cardBtn}>Reservar ruta</Link>
                    </article>
                </div>
            </section>

            <footer style={styles.footer}>
                <p style={{margin:0}}>© {new Date().getFullYear()} Aventuras Outdoor — Organiza tu próxima salida</p>
            </footer>

        </main>
    )

}

const styles = {
    page: {fontFamily: 'Inter, system-ui, -apple-system, Roboto, "Segoe UI", Oxygen', color:'#0f172a', lineHeight:1.4},
    hero: {position:'relative', height: '60vh', minHeight:420, display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden'},
    heroImg: {position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', filter:'brightness(0.6) contrast(1.05)'},
    heroOverlay: {position:'relative', zIndex:2, maxWidth:980, padding:'24px', textAlign:'center', color:'#fff'},
    heroTitle: {fontSize:'clamp(28px,4vw,48px)', margin:'0 0 8px', fontWeight:700, textShadow:'0 4px 18px rgba(0,0,0,0.4)'},
    heroSubtitle: {fontSize:18, margin:'0 0 16px', opacity:0.95},
    ctaRow: {display:'flex', gap:12, justifyContent:'center', marginTop:12},
    ctaPrimary: {background:'#06b6d4', color:'#04263b', padding:'10px 18px', borderRadius:8, textDecoration:'none', fontWeight:700},
    ctaGhost: {background:'transparent', color:'#fff', padding:'10px 18px', borderRadius:8, textDecoration:'none', border:'1px solid rgba(255,255,255,0.2)'},
    indicators: {position:'absolute', left:16, bottom:16, display:'flex', gap:8, zIndex:3},
    indicator: {width:12, height:12, borderRadius:999, background:'#fff', border:'none', cursor:'pointer'},
    gridSection: {Padding:'36px 18px', padding:'36px 18px', maxWidth:1100, margin:'0 auto'},
    sectionTitle: {fontSize:22, margin:'0 0 16px', color:'#06283D'},
    grid: {display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:18},
    card: {background:'#fff', borderRadius:12, boxShadow:'0 6px 18px rgba(2,6,23,0.08)', overflow:'hidden', display:'flex', flexDirection:'column'},
    cardImg: {width:'100%', height:140, objectFit:'cover'},
    cardTitle: {fontSize:18, margin:'12px 16px 4px'},
    cardText: {fontSize:14, margin:'0 16px 12px', color:'#475569'},
    cardBtn: {display:'inline-block', margin:'0 16px 16px', background:'#10b981', color:'#04263b', padding:'8px 12px', borderRadius:8, textDecoration:'none', fontWeight:600},
    footer: {padding:'18px', textAlign:'center', background:'#f8fafc', marginTop:20}
}