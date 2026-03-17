import React, { useState, useEffect } from "react";
import { db } from "../firebase"; 
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import logo from "/vite.svg";

const styles = {
    container: { backgroundColor: "#f4f7f6", height: "100vh", fontFamily: "Arial, sans-serif" },
    header: { display: "flex", justifyContent: "space-between", padding: "15px 40px", backgroundColor: "#fff", borderBottom: "1px solid #ddd", alignItems: 'center' },
    logoImg: { height: "45px" },
    headerInfo: { display: "flex", gap: "20px", alignItems: "center", fontWeight: "600", color: "#666", fontSize: "14px" },
    possBtn: { backgroundColor: "#7fb36a", color: "white", border: "none", padding: "10px 18px", borderRadius: "8px", cursor: "pointer", fontWeight: "bold", fontSize: "12px" },
    dropdown: { position: 'absolute', top: '45px', right: '0', backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', zIndex: 100, minWidth: '120px' },
    dropdownItem: { padding: '10px', cursor: 'pointer', color: '#333', borderBottom: '1px solid #eee' },
    mainContent: { display: "flex", padding: "20px", gap: "20px", height: "calc(100vh - 80px)" },
    sidebar: { flex: 1, backgroundColor: "white", padding: "20px", borderRadius: "15px", boxShadow: "0 4px 10px rgba(0,0,0,0.05)" },
    mapArea: { flex: 4, backgroundColor: "white", padding: "20px", borderRadius: "15px", boxShadow: "0 4px 10px rgba(0,0,0,0.05)", position: 'relative' },
    canvasMesas: { position: 'relative', width: '100%', height: '90%', backgroundColor: '#fdfdfd', borderRadius: '10px', border: '1px dashed #ddd', overflow: 'hidden' },
    title: { color: "#333", borderBottom: "2px solid #7fb36a", paddingBottom: "10px", fontSize: "18px", marginBottom: '15px' },
    table: { width: "100%", borderCollapse: "collapse" },
    th: { textAlign: "left", color: "#aaa", padding: "10px", fontSize: "11px" },
    td: { padding: "12px 10px", borderBottom: "1px solid #f9f9f9", color: "#444", fontSize: "14px" },
    mesaContainer: { display: "flex", flexDirection: "column", alignItems: "center", padding: "10px", transition: "transform 0.2s" },
    mesaTabletop: { width: "70px", height: "70px", display: "flex", justifyContent: "center", alignItems: "center", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" },
    mesaNumber: { fontSize: "18px", fontWeight: "bold", color: "#fff" }, 
    statusText: { fontSize: "9px", fontWeight: "800", marginTop: "5px" }
};

const GestionMesas = ({ onSeleccionarMesa }) => {
    const [mesas, setMesas] = useState([]);
    const [pisoActual, setPisoActual] = useState(1);
    const [mostrarMenuPisos, setMostrarMenuPisos] = useState(false);
    const [editandoMapa, setEditandoMapa] = useState(false);
    
    const [posiciones, setPosiciones] = useState(() => {
        const guardadas = localStorage.getItem("posicionesMesas");
        return guardadas ? JSON.parse(guardadas) : {};
    });

    useEffect(() => {
        const q = query(collection(db, "mesas"), orderBy("numero", "asc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const docs = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setMesas(docs);
        });
        return () => unsubscribe();
    }, []);

    const mesasFiltradas = mesas.filter(m => {
        return pisoActual === 1 ? m.numero <= 12 : m.numero > 12;
    });

    const handleDragEnd = (e, num) => {
        if (!editandoMapa) return;
        const rect = e.currentTarget.parentElement.getBoundingClientRect();
        const x = e.clientX - rect.left - 45; 
        const y = e.clientY - rect.top - 45;
        const nuevasPosiciones = {
            ...posiciones,
            [num]: { x: x > 0 ? x : 0, y: y > 0 ? y : 0 }
        };
        setPosiciones(nuevasPosiciones);
        localStorage.setItem("posicionesMesas", JSON.stringify(nuevasPosiciones));
    };

    const fechaActual = new Date();
    const fechaFormateada = fechaActual.toLocaleDateString('es-MX', { day: '2-digit', month: '2-digit', year: '2-digit' }).replace(/\//g, ' / ');
    const diaCapitalizado = fechaActual.toLocaleDateString('es-MX', { weekday: 'long' }).replace(/^\w/, (c) => c.toUpperCase());

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <img src={logo} alt="OpenAdmin" style={styles.logoImg} />
                    <h2 style={{ marginLeft: '15px', color: '#333', fontSize: '20px' }}>Gestión Operativa</h2>
                </div>
                
                <div style={styles.headerInfo}>
                    <span>Date: {fechaFormateada}</span>
                    <span>Día: {diaCapitalizado}</span>
                    
                    <button 
                        onClick={() => setEditandoMapa(!editandoMapa)}
                        style={{...styles.possBtn, backgroundColor: editandoMapa ? '#e67e22' : '#3498db'}}
                    >
                        {editandoMapa ? "GUARDAR DISEÑO" : "EDITAR MAPA"}
                    </button>

                    <div style={{ position: 'relative' }}>
                        <button style={styles.possBtn} onClick={() => setMostrarMenuPisos(!mostrarMenuPisos)}>
                            PISO {pisoActual} ▾
                        </button>
                        {mostrarMenuPisos && (
                            <div style={styles.dropdown}>
                                <div style={styles.dropdownItem} onClick={() => { setPisoActual(1); setMostrarMenuPisos(false); }}>Piso 1</div>
                                <div style={styles.dropdownItem} onClick={() => { setPisoActual(2); setMostrarMenuPisos(false); }}>Piso 2</div>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <div style={styles.mainContent}>
                <aside style={styles.sidebar}>
                    <h3 style={styles.title}>Meseros Activos</h3>
                    <table style={styles.table}>
                        <thead>
                            <tr><th style={styles.th}>Nombre</th><th style={styles.th}>Mesa</th></tr>
                        </thead>
                        <tbody>
                            <tr><td style={styles.td}>Juan</td><td style={styles.td}>5</td></tr>
                            <tr><td style={styles.td}>Laura</td><td style={styles.td}>2</td></tr>
                        </tbody>
                    </table>
                </aside>

                <section style={styles.mapArea}>
                    <h3 style={styles.title}>Distribución de Mesas - {editandoMapa ? "Modo Edición" : "Modo Ventas"}</h3>
                    <div style={styles.canvasMesas}>
                        {mesasFiltradas.map((mesa) => {
                            const num = mesa.numero.toString();
                            const estaOcupada = mesa.estado === 'ocupada';
                            const pos = posiciones[num] || { x: (parseInt(num)%4)*150, y: Math.floor(parseInt(num)/4)*120 };

                            return (
                                <div 
                                    key={mesa.id} 
                                    draggable={editandoMapa}
                                    onDragEnd={(e) => handleDragEnd(e, num)}
                                    onClick={() => !editandoMapa && onSeleccionarMesa(num)}
                                    style={{
                                        ...styles.mesaContainer,
                                        position: 'absolute',
                                        left: `${pos.x}px`,
                                        top: `${pos.y}px`,
                                        cursor: editandoMapa ? 'move' : 'pointer',
                                        zIndex: editandoMapa ? 10 : 1
                                    }}
                                >
                                    <div style={{
                                        ...styles.mesaTabletop,
                                        backgroundColor: estaOcupada ? '#e74c3c' : '#7fb36a',
                                        opacity: editandoMapa ? 0.7 : 1
                                    }}>
                                        <span style={styles.mesaNumber}>{num}</span>
                                    </div>
                                    <span style={{
                                        ...styles.statusText,
                                        color: estaOcupada ? '#e74c3c' : '#7fb36a'
                                    }}>
                                        {estaOcupada ? "OCUPADA" : editandoMapa ? "MOVER" : "LIBRE"}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default GestionMesas;