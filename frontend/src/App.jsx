import React, { useState } from 'react';
import GestionMesas from './views/GestionMesas'; 
import OpenAdmin from './views/OpenAdmin'; 
import POSMesero from './views/POSMesero'; 
import LoginPIN from './components/LoginPIN'; // Importamos el muro de seguridad

function App() {
  const [usuario, setUsuario] = useState(null); // Estado para el usuario autenticado
  const [seccion, setSeccion] = useState('tablero'); 
  const [mesaSeleccionada, setMesaSeleccionada] = useState(null);

  // Manejador de Login exitoso
  const alLoguear = (datosUsuario) => {
    setUsuario(datosUsuario);
    // Si es mesero, lo mandamos directo al mapa [cite: 11]
    if (datosUsuario.rol === 'mesero') setSeccion('tablero');
    // Si es admin, puede ir al panel [cite: 9]
    else if (datosUsuario.rol === 'admin') setSeccion('admin');
  };

  const alSeleccionarMesa = (numMesa) => {
    setMesaSeleccionada(numMesa);
    setSeccion('pos');
  };

  // Si no hay usuario, mostramos el Teclado Numérico (Nivel Interfaz) [cite: 22, 26]
  if (!usuario) {
    return (
      <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f4f7f6' }}>
        <LoginPIN onLoginSuccess={alLoguear} />
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <nav style={navStyles.bar}>
        <div style={navStyles.logo}>OPEN<b>ADMIN</b> | {usuario.nombre} ({usuario.rol})</div>
        <div style={navStyles.links}>
          {/* RBAC: Solo mostramos el botón si tiene el permiso [cite: 7, 31] */}
          {usuario.permisos.includes('pos') && (
            <button 
              style={seccion === 'tablero' ? navStyles.btnActive : navStyles.btn}
              onClick={() => setSeccion('tablero')}
            >
              MAPA DE MESAS
            </button>
          )}
          
          {usuario.permisos.includes('reportes') && (
            <button 
              style={seccion === 'admin' ? navStyles.btnActive : navStyles.btn}
              onClick={() => setSeccion('admin')}
            >
              PANEL ADMINISTRATIVO
            </button>
          )}

          <button style={navStyles.logoutBtn} onClick={() => setUsuario(null)}>SALIR</button>
        </div>
      </nav>

      <main style={{ flex: 1, overflow: 'hidden' }}>
        {seccion === 'tablero' && usuario.permisos.includes('pos') && (
          <GestionMesas onSeleccionarMesa={alSeleccionarMesa} />
        )}

        {seccion === 'admin' && usuario.permisos.includes('reportes') && (
          <OpenAdmin />
        )}

        {seccion === 'pos' && (
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <button onClick={() => setSeccion('tablero')} style={navStyles.backBtn}>
              ← REGRESAR AL MAPA (Mesa {mesaSeleccionada})
            </button>
            <div style={{ flex: 1, overflowY: 'auto' }}>
              <POSMesero mesa={mesaSeleccionada} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

const navStyles = {
  bar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 30px', height: '60px', backgroundColor: '#1a3a14', color: 'white' },
  logo: { fontSize: '18px', color: '#7fb36a', letterSpacing: '1px' },
  links: { display: 'flex', gap: '20px', alignItems: 'center' },
  btn: { background: 'none', border: 'none', color: '#e1e7e3ff', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' },
  btnActive: { background: 'none', border: 'none', color: 'white', borderBottom: '2px solid #7fb36a', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' },
  backBtn: { backgroundColor: '#7fb36a', color: 'white', border: 'none', padding: '12px', cursor: 'pointer', fontWeight: 'bold', width: '100%' },
  logoutBtn: { backgroundColor: '#c0392b', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '10px' }
};

export default App;