import React, { useState } from 'react';
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import app from '../firebase'; 

const auth = getAuth(app);

const LoginRestaurante = ({ onAuthSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [sidebarVisible, setSidebarVisible] = useState(false);
  
  // Estado para controlar qué sección del menú está abierta
  const [seccionAbierta, setSeccionAbierta] = useState(null);

  const toggleSeccion = (seccion) => {
    setSeccionAbierta(seccionAbierta === seccion ? null : seccion);
  };

  const manejarLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onAuthSuccess();
    } catch (err) {
      console.error(err);
      setError("Credenciales de sucursal incorrectas.");
    }
  };

  return (
    <div style={styles.mainContainer}>
      
      {/* BARRA SUPERIOR */}
      <div style={styles.topBar}>
        <div 
          style={styles.logoWrapper}
          onMouseEnter={() => setSidebarVisible(true)}
        >
          <span style={styles.logoText}>OPEN<b>ADMIN</b></span>
        </div>
      </div>

      {/* SIDEBAR LADO IZQUIERDO */}
      <div 
        style={{
          ...styles.sidebar,
          transform: sidebarVisible ? 'translateX(0)' : 'translateX(-100%)',
          opacity: sidebarVisible ? 1 : 0
        }}
        onMouseLeave={() => {
          setSidebarVisible(false);
          setSeccionAbierta(null); // Cerramos las secciones al salir
        }}
      >
        <div style={styles.sidebarContent}>
          <h3 style={styles.sidebarTitle}>Menú de Terminal</h3>
          <div style={styles.sidebarDivider}></div>
          
          {/* SECCIÓN: QUIÉNES SOMOS */}
          <div style={styles.menuGroup}>
            <button onClick={() => toggleSeccion('quienes')} style={styles.sidebarItem}>
              ¿Quiénes somos? {seccionAbierta === 'quienes' ? '▲' : '▼'}
            </button>
            {seccionAbierta === 'quienes' && (
              <div style={styles.infoPanel}>
                En OpenAdmin, somos un equipo joven que fusiona tecnología y gastronomía para transformar la administración de restaurantes. Nacimos para facilitar el acceso a herramientas profesionales, apoyando a quienes, como nosotros, están construyendo su propio camino desde cero.
              </div>
            )}
          </div>

          {/* SECCIÓN: REDES SOCIALES */}
          <div style={styles.menuGroup}>
            <button onClick={() => toggleSeccion('redes')} style={styles.sidebarItem}>
              Redes Sociales {seccionAbierta === 'redes' ? '▲' : '▼'}
            </button>
            {seccionAbierta === 'redes' && (
              <div style={styles.infoPanel}>
                <b>Instagram:</b> OPEN_ADMININS<br/>
                <b>Facebook:</b> OPEN_ADMINFB
              </div>
            )}
          </div>

          {/* SECCIÓN: CONTACTO */}
          <div style={styles.menuGroup}>
            <button onClick={() => toggleSeccion('contacto')} style={styles.sidebarItem}>
              Contacto {seccionAbierta === 'contacto' ? '▲' : '▼'}
            </button>
            {seccionAbierta === 'contacto' && (
              <div style={styles.infoPanel}>
                <b>Correo:</b> Open_Admin@gmail.com<br/>
                <b>Número:</b> [Tu número aquí]
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FORMULARIO A LA DERECHA */}
      <div style={styles.contentRight}>
        <div style={styles.card}>
          <h2 style={styles.title}>Acceso Institucional</h2>
          <p style={styles.subtitle}>Terminal autorizada para: <b>La Cabaña Suiza</b></p>
          
          <form onSubmit={manejarLogin} style={styles.form}>
            <input 
              type="email" 
              placeholder="Correo electrónico" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              style={styles.input}
              required 
            />
            <input 
              type="password" 
              placeholder="Contraseña" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              style={styles.input}
              required 
            />
            {error && <p style={styles.error}>{error}</p>}
            <button type="submit" style={styles.button}>ACTIVAR TERMINAL</button>
          </form>
        </div>
      </div>
    </div>
  );
};

const verdeOlivoTransparente = 'rgba(26, 58, 20, 0.7)';

const styles = {
  mainContainer: { position: 'relative', width: '100%', height: '100%', zIndex: 5 },
  topBar: { 
    position: 'absolute', top: 0, left: 0, width: '100%', height: '70px', 
    backgroundColor: verdeOlivoTransparente,
    display: 'flex', alignItems: 'center', padding: '0 50px', boxSizing: 'border-box',
    borderBottom: '1px solid rgba(255,255,255,0.1)'
  },
  logoWrapper: { cursor: 'pointer', padding: '10px 0' },
  logoText: { color: 'white', fontSize: '24px', letterSpacing: '2px' },
  
  sidebar: {
    position: 'absolute', top: '70px', left: 0, width: '25%', height: 'calc(100% - 70px)',
    backgroundColor: verdeOlivoTransparente, borderRight: '1px solid rgba(255,255,255,0.1)',
    zIndex: 10, transition: 'all 0.4s ease-in-out', overflowY: 'auto'
  },
  sidebarContent: { padding: '30px' },
  sidebarTitle: { color: '#ccc', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px' },
  sidebarDivider: { height: '1px', backgroundColor: 'rgba(255,255,255,0.1)', marginBottom: '20px' },
  
  menuGroup: { marginBottom: '10px' },
  sidebarItem: { 
    width: '100%', background: 'none', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.05)',
    padding: '15px 0', color: 'white', textAlign: 'left', fontSize: '15px', cursor: 'pointer',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
  },
  infoPanel: { 
    padding: '15px', backgroundColor: 'rgba(255,255,255,0.1)', color: '#eee', 
    fontSize: '13px', lineHeight: '1.6', borderRadius: '8px', marginTop: '5px' 
  },

  contentRight: { height: '100%', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', paddingRight: '10%', boxSizing: 'border-box' },
  card: { 
    backgroundColor: 'rgba(255, 255, 255, 0.95)', padding: '50px', borderRadius: '25px', 
    boxShadow: '0 20px 40px rgba(0,0,0,0.4)', textAlign: 'center', width: '380px'
  },
  title: { margin: '0 0 10px 0', color: '#1a3a14', fontSize: '24px' },
  subtitle: { color: '#555', fontSize: '14px', marginBottom: '30px' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  input: { padding: '15px', borderRadius: '12px', border: '1px solid #ccc', fontSize: '16px' },
  button: { backgroundColor: '#1a3a14', color: 'white', border: 'none', padding: '16px', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' },
  error: { color: '#d32f2f', fontSize: '13px' }
};

export default LoginRestaurante;