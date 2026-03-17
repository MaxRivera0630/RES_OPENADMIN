import React, { useState, useRef } from 'react';
import axios from 'axios';
import fondoLogin from '../assets/fondo-login.jpg';
import logoOpenAdmin from '../assets/logo.png';

const LoginPIN = ({ onLoginSuccess }) => {
    const [userId, setUserId] = useState(""); 
    const [pin, setPin] = useState(new Array(4).fill(""));
    const inputRefs = useRef([]);

    const handleChange = (element, index) => {
        if (isNaN(element.value)) return false;
        const newPin = [...pin];
        newPin[index] = element.value;
        setPin(newPin);
        if (element.value !== "" && index < 3) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !pin[index] && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    const handleLogin = async () => {
        const pinString = pin.join("");
        if (!userId) return alert("Por favor, selecciona un perfil de usuario");
        
        try {
            const res = await axios.post('http://127.0.0.1:5000/login', {
                user_id: userId, 
                pin: pinString
            });
            if (res.data.success) {
                onLoginSuccess(res.data);
            }
        } catch (err) {
            alert("PIN Incorrecto");
            setPin(new Array(4).fill(""));
            if (inputRefs.current[0]) inputRefs.current[0].focus();
        }
    };

    return (
        <div style={{...styles.heroContainer, backgroundImage: `url(${fondoLogin})`}}>
            
            {/* HEADER: Simetría entre Texto y Logo */}
            <header style={styles.header}>
                <h1 style={styles.brandName}>OpenAdmin</h1>
                <img src={logoOpenAdmin} alt="Logo" style={styles.logoImg} />
            </header>

            {/* CUERPO: Tarjeta de login alineada a la derecha */}
            <div style={styles.contentWrapper}>
                <div style={styles.loginCard}>
                    <h2 style={styles.cardTitle}>Accede a tu cuenta</h2>
                    
                    <select 
                        value={userId} 
                        onChange={(e) => setUserId(e.target.value)}
                        style={styles.select}
                    >
                        <option value="">Seleccionar Usuario...</option>
                        <option value="maximiliano">Maximiliano (Admin)</option>
                        <option value="gerente_sucursal">Gerente Sucursal</option>
                        <option value="juan_mesero">Juan Mesero (Mesero)</option>
                        <option value="cocinero_principal">Cocinero (Producción)</option>
                    </select>

                    <p style={styles.pinLabel}>Ingresa tu PIN</p>
                    <div style={styles.pinContainer}>
                        {pin.map((data, index) => (
                            <input
                                key={index}
                                type="password"
                                maxLength="1"
                                ref={(el) => (inputRefs.current[index] = el)}
                                value={data}
                                onChange={(e) => handleChange(e.target, index)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                style={styles.pinInput}
                            />
                        ))}
                    </div>

                    <button onClick={handleLogin} style={styles.btnIngresar}>
                        INGRESAR
                    </button>
                </div>
            </div>

            {/* FOOTER */}
            <footer style={styles.footer}>
                <span style={styles.footerText}>Redes Sociales</span>
                <span style={styles.footerText}>Contacto</span>
            </footer>
        </div>
    );
};

const styles = {
    heroContainer: {
        height: '100vh', width: '100%',
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden'
    },
    header: {
        height: '90px', width: '100%', padding: '0 80px', // Padding aumentado para simetría
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        backgroundColor: 'white', zIndex: 100, boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        boxSizing: 'border-box'
    },
    brandName: { color: '#8dbd6d', fontSize: '32px', margin: 0, fontWeight: 'bold' },
    logoImg: { height: '60px', width: 'auto', objectFit: 'contain' },

    contentWrapper: {
        flex: 1, display: 'flex', justifyContent: 'flex-end',
        alignItems: 'center', paddingRight: '10%', zIndex: 5
    },
    loginCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.88)', padding: '50px 40px',
        borderRadius: '30px', width: '420px', textAlign: 'center',
        boxShadow: '0 15px 35px rgba(0,0,0,0.2)', backdropFilter: 'blur(10px)'
    },
    cardTitle: { color: '#8dbd6d', fontSize: '26px', marginBottom: '30px', fontWeight: 'bold' },
    select: { 
        width: '100%', padding: '12px', borderRadius: '10px', 
        marginBottom: '25px', border: '1px solid #ddd', fontSize: '16px',
        backgroundColor: 'white', outline: 'none'
    },
    pinLabel: { color: '#8dbd6d', fontWeight: 'bold', marginBottom: '15px', fontSize: '18px' },
    pinContainer: { display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '35px' },
    pinInput: { 
        width: '55px', height: '65px', borderRadius: '12px', border: '1px solid #ddd', 
        textAlign: 'center', fontSize: '24px', backgroundColor: 'white', outline: 'none'
    },
    btnIngresar: {
        width: '100%', padding: '15px', backgroundColor: '#accb8b', color: 'white',
        border: 'none', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer', 
        fontSize: '18px', transition: '0.3s'
    },
    footer: {
        height: '70px', width: '100%', display: 'flex', justifyContent: 'center', 
        gap: '80px', alignItems: 'center', backgroundColor: 'white', zIndex: 10
    },
    footerText: { fontWeight: 'bold', color: '#333' }
};

export default LoginPIN;