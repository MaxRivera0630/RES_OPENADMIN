import React, { useState } from 'react';
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import app from '../firebase'; 

const auth = getAuth(app);

const LoginRestaurante = ({ onAuthSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const manejarLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onAuthSuccess();
    } catch (err) {
      console.error("Error de Auth:", err);
      setError("Credenciales de sucursal incorrectas.");
    }
  };

  return (
    <div style={styles.card}>
      <div style={styles.logoContainer}>
        OPEN<b>ADMIN</b>
      </div>
      <h2 style={styles.title}>Acceso Institucional</h2>
      <p style={styles.subtitle}>Terminal autorizada para: <b>La Cabaña Suiza</b></p>
      
      <form onSubmit={manejarLogin} style={styles.form}>
        <input 
          type="email" 
          placeholder="Correo de la sucursal" 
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
  );
};

const styles = {
  card: { 
    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
    padding: '45px', 
    borderRadius: '20px', 
    boxShadow: '0 15px 35px rgba(0,0,0,0.3)', 
    textAlign: 'center', 
    width: '400px',
    border: '1px solid rgba(255,255,255,0.2)',
    backdropFilter: 'blur(10px)'
  },
  logoContainer: { fontSize: '28px', color: '#1a3a14', marginBottom: '10px', letterSpacing: '3px', fontWeight: '300' },
  title: { margin: '0 0 5px 0', color: '#333', fontSize: '22px', fontWeight: '700' },
  subtitle: { color: '#666', fontSize: '14px', marginBottom: '30px' },
  form: { display: 'flex', flexDirection: 'column', gap: '18px' },
  input: { padding: '15px', borderRadius: '10px', border: '1px solid #ccc', fontSize: '16px', outline: 'none', backgroundColor: '#f9f9f9' },
  button: { backgroundColor: '#1a3a14', color: 'white', border: 'none', padding: '15px', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px', textTransform: 'uppercase', letterSpacing: '1px' },
  error: { color: '#d32f2f', fontSize: '13px', margin: '0', fontWeight: '600' }
};

export default LoginRestaurante;