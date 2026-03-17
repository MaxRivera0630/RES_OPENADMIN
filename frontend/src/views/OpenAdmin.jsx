import React, { useState, useEffect } from "react";
import axios from "axios";
import { db } from "../firebase";
import { collection, setDoc, getDocs, deleteDoc, doc } from "firebase/firestore";

const OpenAdmin = () => {
    // --- ESTADOS ---
   const [menu, setMenu] = useState([]); // eslint-disable-line
    const [insumos, setInsumos] = useState([]);
    const [stats, setStats] = useState({ ventasHoy: 0, ordenes: 0, ticketPromedio: 0, insumosBajos: 0 });
    const [empleados, setEmpleados] = useState([]);
    const [nuevoEmpleado, setNuevoEmpleado] = useState({ nombre: "", telefono: "", password: "", rol: "mesero" });

    const [currentPage, setCurrentPage] = useState("inicio");
    const [pinModalOpen, setPinModalOpen] = useState(false);
    const [pinVal, setPinVal] = useState("");
    const [toast, setToast] = useState({ msg: "", visible: false });

    const titles = {
        inicio: "Inicio",
        insumos: "Insumos",
        personal: "Personal",
        reporte: "Reporte de Ventas"
    };

    // --- CARGA DE DATOS ---
const fetchDatos = async () => {
    try {
        // Usamos las nuevas rutas de tu app.py corregida
        const [resMenu, resInsumos, resStats] = await Promise.all([
            axios.get('http://127.0.0.1:5000/api/productos'),
            axios.get('http://127.0.0.1:5000/api/insumos'),
            axios.get('http://127.0.0.1:5000/api/stats-hoy')
        ]);
        
        setMenu(resMenu.data);
        setInsumos(resInsumos.data);
        setStats(resStats.data);
    } catch (error) {
        console.error("Error de conexión con el Backend:", error);
        showToast("⚠️ Error: El servidor no responde");
    }
};

    const obtenerEmpleados = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "usuarios"));
            const lista = querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
            setEmpleados(lista);
        } catch (e) {
            console.error("Error cargando personal:", e);
        }
    };

const agregarEmpleado = async (e) => {
    e.preventDefault();
    if (!nuevoEmpleado.nombre || !nuevoEmpleado.password) return showToast("Faltan datos");

    try {
        // Enviamos al endpoint de Python que usa bcrypt [cite: 35, 36]
        const res = await axios.post('http://127.0.0.1:5000/api/registrar-usuario', {
            nombre: nuevoEmpleado.nombre,
            rol: nuevoEmpleado.rol,
            pin_plano: nuevoEmpleado.password // Python lo convertirá en hash 
        });

        if (res.status === 201) {
            showToast("✓ Empleado registrado con éxito");
            setNuevoEmpleado({ nombre: "", password: "", rol: "mesero" });
            obtenerEmpleados(); // Refresca la lista de la tabla
        }
    } catch (error) {
        showToast(" Error al registrar en el servidor");
    }
};

    const eliminarEmpleado = async (id) => {
        if (window.confirm("¿Eliminar empleado?")) {
            await deleteDoc(doc(db, "usuarios", id));
            obtenerEmpleados();
            showToast("Empleado eliminado");
        }
    };

const descargarFactura = async (ordenId) => {
    try {
        const res = await axios.get(`http://127.0.0.1:5000/api/generar-factura/${ordenId}`);
        if(res.data.url) {
            window.open(`http://127.0.0.1:5000/${res.data.url}`, '_blank');
            showToast("✓ Factura PDF lista");
        }
    } catch (error) {
        showToast(" Error al generar PDF");
    }
};

    // --- EFECTO CORREGIDO ---
useEffect(() => {
    // Definimos la función aquí adentro para que el editor sepa 
    // que solo se usa para este efecto inicial.
    const cargarTodo = async () => {
        await fetchDatos();
        await obtenerEmpleados();
    };

    cargarTodo();
}, [currentPage]);

    const showToast = (msg) => {
        setToast({ msg, visible: true });
        setTimeout(() => setToast({ msg: "", visible: false }), 3000);
    };

    const styles = `
    .open-admin-container { display: flex; height: 100vh; background: #f4f6f5; font-family: sans-serif; }
    .sidebar { width: 240px; background: #1e3328; color: white; display: flex; flex-direction: column; }
    .nav-item { padding: 15px 20px; border: none; background: none; color: #8aab95; text-align: left; cursor: pointer; width: 100%; }
    .nav-item.active { background: #3d7a4f; color: white; }
    .main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
    .topbar { background: white; padding: 20px; display: flex; justify-content: space-between; border-bottom: 1px solid #d8e8df; }
    .content { padding: 25px; overflow-y: auto; }
    .card { background: white; border-radius: 12px; padding: 20px; border: 1px solid #d8e8df; margin-bottom: 20px; }
    .stat-box { padding: 15px; background: #f9fbf9; border-radius: 8px; text-align: center; flex: 1; border: 1px solid #eee; }
    .btn-primary { background: #3d7a4f; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; }
    .toast { position: fixed; bottom: 20px; right: 20px; background: #333; color: white; padding: 10px 20px; border-radius: 8px; display: ${toast.visible ? 'block' : 'none'}; }
    table { width: 100%; border-collapse: collapse; }
    td, th { padding: 12px; text-align: left; border-bottom: 1px solid #eee; }
    .modal { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: ${pinModalOpen ? 'flex' : 'none'}; justify-content: center; align-items: center; }
    `;

    return (
        <div className="open-admin-container">
            <style>{styles}</style>
            
            <nav className="sidebar">
                <div style={{padding: '20px', textAlign: 'center'}}>
                    <h2 style={{color: '#3d7a4f'}}>OpenAdmin</h2>
                </div>
                {Object.entries(titles).map(([id, label]) => (
                    <button key={id} className={`nav-item ${currentPage === id ? "active" : ""}`} onClick={() => setCurrentPage(id)}>
                        {label}
                    </button>
                ))}
            </nav>

            <div className="main">
                <div className="topbar">
                    <h1>{titles[currentPage]}</h1>
                    <button className="btn-primary" style={{backgroundColor: '#e05252'}} onClick={() => setPinModalOpen(true)}>Cerrar Turno</button>
                </div>

                <div className="content">
                    {currentPage === "inicio" && (
                        <div className="card">
                            <h3>Resumen de Ventas</h3>
                            <div style={{display: 'flex', gap: '20px', marginTop: '15px'}}>
                                <div className="stat-box"><small>VENTAS</small><div>${stats.ventasHoy}</div></div>
                                <div className="stat-box"><small>ÓRDENES</small><div>{stats.ordenes}</div></div>
                                <div className="stat-box"><small>STOCK BAJO</small><div>{stats.insumosBajos}</div></div>
                            </div>
                        </div>
                    )}

{currentPage === "insumos" && (
    <div className="card">
        <h3>Inventario de Insumos</h3>
        <p style={{fontSize: '12px', color: '#666', marginBottom: '15px'}}>
            Módulo de Producción: Control de disponibilidad de insumos [cite: 12]
        </p>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
                <tr style={{ backgroundColor: '#f9fbf9' }}>
                    <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #3d7a4f' }}>Insumo</th>
                    <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #3d7a4f' }}>Stock Actual</th>
                    <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #3d7a4f' }}>Mínimo</th>
                    <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #3d7a4f' }}>Estado</th>
                </tr>
            </thead>
            <tbody>
                {insumos.map(ins => {
                    // Lógica de alerta basada en tu PDF (Punto de Reorden) 
                    const esBajo = ins.cantidad_actual <= (ins.minimo || 5); 
                    
                    return (
                        <tr key={ins.id} style={{ borderBottom: '1px solid #eee' }}>
                            <td style={{ padding: '12px' }}>{ins.nombre}</td>
                            <td style={{ 
                                padding: '12px', 
                                fontWeight: 'bold', 
                                color: esBajo ? '#e05252' : '#3d7a4f' 
                            }}>
                                {ins.cantidad_actual} {ins.unidad}
                            </td>
                            <td style={{ padding: '12px', color: '#888' }}>
                                {ins.minimo || 5} {ins.unidad}
                            </td>
                            <td style={{ padding: '12px' }}>
                                <span style={{ 
                                    padding: '4px 10px', 
                                    borderRadius: '20px', 
                                    fontSize: '10px',
                                    fontWeight: 'bold',
                                    backgroundColor: esBajo ? '#fdeaea' : '#eafaf1',
                                    color: esBajo ? '#e05252' : '#3d7a4f',
                                    border: `1px solid ${esBajo ? '#e05252' : '#3d7a4f'}`
                                }}>
                                    {esBajo ? "⚠️ BAJO STOCK" : "✓ DISPONIBLE"}
                                </span>
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    </div>
)}

                    {currentPage === "personal" && (
                        <>
                            <div className="card">
                                <h3>Registrar Nuevo Personal</h3>
                                <form onSubmit={agregarEmpleado} style={{display: 'flex', gap: '10px'}}>
                                    <input type="text" placeholder="Nombre" value={nuevoEmpleado.nombre} onChange={e => setNuevoEmpleado({...nuevoEmpleado, nombre: e.target.value})} />
                                    <input type="text" placeholder="Teléfono" value={nuevoEmpleado.telefono} onChange={e => setNuevoEmpleado({...nuevoEmpleado, telefono: e.target.value})} />
                                    <select value={nuevoEmpleado.rol} onChange={e => setNuevoEmpleado({...nuevoEmpleado, rol: e.target.value})}>
                                        <option value="mesero">Mesero</option>
                                        <option value="gerente">Gerente</option>
                                    </select>
                                    <button type="submit" className="btn-primary">Añadir</button>
                                </form>
                            </div>

                            <div className="card">
                                <h3>Plantilla Activa</h3>
                                <table>
                                    <thead><tr><th>Nombre</th><th>Teléfono</th><th>Rol</th><th>Acción</th></tr></thead>
                                    <tbody>
                                        {empleados.map(emp => (
                                            <tr key={emp.id}>
                                                <td>{emp.nombre}</td>
                                                <td>{emp.telefono}</td>
                                                <td>{emp.rol}</td>
                                                <td><button onClick={() => eliminarEmpleado(emp.id)} style={{color: 'red', border: 'none', background: 'none', cursor: 'pointer'}}>Eliminar</button></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Modal para usar pinVal y cerrar el modal */}
            <div className="modal">
                <div className="card" style={{width: '300px', textAlign: 'center'}}>
                    <h3>Pin de Seguridad</h3>
                    <input type="password" value={pinVal} onChange={(e) => setPinVal(e.target.value)} placeholder="0000" style={{fontSize: '24px', textAlign: 'center', width: '100%'}} />
                    <div style={{marginTop: '20px', display: 'flex', gap: '10px'}}>
                        <button className="btn-primary" onClick={() => setPinModalOpen(false)}>Cancelar</button>
                        <button className="btn-primary" style={{backgroundColor: '#e05252'}} onClick={() => { alert("Turno Cerrado"); setPinModalOpen(false); }}>Confirmar</button>
                    </div>
                </div>
            </div>

            <div className="toast">{toast.msg}</div>
        </div>
    );
};

export default OpenAdmin;