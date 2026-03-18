import React, { useState } from 'react';
import GestionMesas from './views/GestionMesas'; 
import OpenAdmin from './views/OpenAdmin'; 
import POSMesero from './views/POSMesero'; 
import LoginPIN from './components/LoginPIN'; 
import LoginRestaurante from './components/LoginRestaurante';

function App() {
  const [restauranteAutenticado, setRestauranteAutenticado] = useState(false);
  const [usuario, setUsuario] = useState(null);
  const [seccion, setSeccion] = useState('tablero'); 
  const [mesaSeleccionada, setMesaSeleccionada] = useState(null);

  const alLoguear = (datosUsuario) => {
    setUsuario(datosUsuario);
    if (datosUsuario.rol === 'mesero') setSeccion('tablero');
    else if (datosUsuario.rol === 'admin') setSeccion('admin');
  };

  const alSeleccionarMesa = (numMesa) => {
    setMesaSeleccionada(numMesa);
    setSeccion('pos');
  };

  // --- FLUJO DE PANTALLAS ---

  // 1. LOGIN INSTITUCIONAL CON DISEÑO AVANZADO
  if (!restauranteAutenticado) {
    return (
      <div style={layoutStyles.container}>
        <img 
          src="/src/assets/image_f4a0e7.jpg" // Asegúrate de que el nombre coincida con tu archivo
          alt="Fondo La Cabaña Suiza"
          style={layoutStyles.backgroundImage}
        />
        <div style={layoutStyles.overlay}></div>
        <LoginRestaurante onAuthSuccess={() => setRestauranteAutenticado(true)} />
      </div>
    );
  }

  // 2. MURO DE PIN (EMPLEADOS)
  if (!usuario) {
    return (
      <div style={layoutStyles.centeredPIN}>
        <LoginPIN onLoginSuccess={alLoguear} />
      </div>
    );
  }

  // 3. SISTEMA PRINCIPAL
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <nav style={navStyles.bar}>
        <div style={navStyles.logo}>OPEN<b>ADMIN</b> | {usuario.nombre}</div>
        <div style={navStyles.links}>
          {usuario.permisos.includes('pos') && (
            <button onClick={() => setSeccion('tablero')} style={seccion === 'tablero' ? navStyles.btnActive : navStyles.btn}>MAPA</button>
          )}
          {usuario.permisos.includes('reportes') && (
            <button onClick={() => setSeccion('admin')} style={seccion === 'admin' ? navStyles.btnActive : navStyles.btn}>ADMIN</button>
          )}
          <button style={navStyles.logoutBtn} onClick={() => setUsuario(null)}>SALIR</button>
        </div>
      </nav>

      <main style={{ flex: 1, overflow: 'hidden' }}>
        {seccion === 'tablero' && <GestionMesas onSeleccionarMesa={alSeleccionarMesa} />}
        {seccion === 'admin' && <OpenAdmin />}
        {seccion === 'pos' && (
          <div style={{ height: '100%' }}>
            <button onClick={() => setSeccion('tablero')} style={navStyles.backBtn}>← REGRESAR (Mesa {mesaSeleccionada})</button>
            <POSMesero mesa={mesaSeleccionada} />
          </div>
        )}
      </main>
    </div>
  );
}

const layoutStyles = {
  container: { height: '100vh', width: '100vw', position: 'relative', overflow: 'hidden', fontFamily: 'Arial, sans-serif' },
  backgroundImage: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 1 },
  overlay: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.5)', zIndex: 2 },
  centeredPIN: { height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f4f7f6', position: 'relative', zIndex: 10 }
};

const navStyles = {
  bar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 30px', height: '60px', backgroundColor: '#1a3a14', color: 'white' },
  logo: { fontSize: '18px', color: '#7fb36a' },
  links: { display: 'flex', gap: '20px' },
  btn: { background: 'none', border: 'none', color: '#ccc', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' },
  btnActive: { background: 'none', border: 'none', color: 'white', borderBottom: '2px solid #7fb36a', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' },
  backBtn: { backgroundColor: '#7fb36a', color: 'white', border: 'none', padding: '10px', cursor: 'pointer', fontWeight: 'bold', width: '100%' },
  logoutBtn: { backgroundColor: '#c0392b', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }
};

export default App;