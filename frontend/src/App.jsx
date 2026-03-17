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

  // 1. LOGIN INSTITUCIONAL (FONDO VERDE OLIVO)
  if (!restauranteAutenticado) {
    return (
      <div style={layoutStyles.centered}>
        <LoginRestaurante onAuthSuccess={() => setRestauranteAutenticado(true)} />
      </div>
    );
  }

  // 2. MURO DE PIN (EMPLEADOS)
  if (!usuario) {
    return (
      <div style={layoutStyles.centered}>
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

// --- ESTILOS ---

const layoutStyles = {
  centered: { 
    height: '100vh', 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    // Color verde olivo inspirado en tu imagen
    background: 'linear-gradient(135deg, #1a3a14 0%, #2d5225 100%)',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
  }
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