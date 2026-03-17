import React, { useState, useEffect } from 'react';
import axios from 'axios';

const POSMesero = () => {
  const [productos, setProductos] = useState([]);
  const [pedido, setPedido] = useState([]);
  const [mesa, setMesa] = useState("");

  // 1. Cargar el menú real desde el Backend
  useEffect(() => {
    const cargarMenu = async () => {
      try {
        const respuesta = await axios.get('http://127.0.0.1:5000/menu');
        setProductos(respuesta.data);
      } catch (error) {
        console.error("Error al cargar el menú:", error);
      }
    };
    cargarMenu();
  }, []);

  const agregarAlPedido = (p) => {
    setPedido([...pedido, p]);
  };

const enviarOrden = async () => {
    // Validaciones básicas
    if (!mesa || pedido.length === 0) {
      return alert("⚠️ Por favor, selecciona una mesa y agrega productos.");
    }

    // Calculamos el total para enviarlo de una vez
    const totalCalculado = pedido.reduce((acc, item) => acc + item.precio, 0);

    const datosOrden = {
      mesa: `mesa_${mesa}`, // Lo mandamos con el formato que definimos: mesa_1, mesa_2...
      productos: pedido,     // Mandamos los objetos completos (incluyendo su receta)
      total: totalCalculado
    };

    try {
      // Le pegamos a tu servidor de Python (FastAPI/Flask)
      const respuesta = await axios.post('http://127.0.0.1:5000/ordenar', datosOrden);
      
      if (respuesta.status === 201) {
        alert("✅ Comanda enviada y stock actualizado correctamente.");
        setPedido([]); // Limpiamos la comanda
        setMesa("");   // Limpiamos la mesa
      }
    } catch (error) {
      console.error("Error al enviar la orden:", error);
      alert("❌ Error de servidor: No se pudo procesar la orden o no hay stock.");
    }
  };

  return (
    <div style={{ padding: '20px', display: 'flex', gap: '20px', fontFamily: 'sans-serif' }}>
      <div style={{ flex: 1 }}>
        <h3 style={{ borderBottom: '2px solid #e74c3c', paddingBottom: '10px' }}>Menú Real</h3>
        {productos.map(p => (
          <button 
            key={p.id} 
            onClick={() => agregarAlPedido(p)} 
            style={{ display: 'block', margin: '10px 0', padding: '15px', width: '100%', cursor: 'pointer', borderRadius: '8px', border: '1px solid #ddd' }}
          >
            <strong>{p.nombre}</strong> - ${p.precio}
            <br />
            <small style={{color: '#666'}}>{p.categoria}</small>
          </button>
        ))}
      </div>

      <div style={{ flex: 1, backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '10px' }}>
        <h3>Comanda - Mesa: 
          <input type="number" value={mesa} onChange={(e) => setMesa(e.target.value)} style={{ width: '50px', marginLeft: '10px' }} />
        </h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {pedido.map((item, index) => (
            <li key={index} style={{ padding: '5px 0', borderBottom: '1px solid #eee' }}>
              {item.nombre} - ${item.precio}
            </li>
          ))}
        </ul>
        <div style={{ marginTop: '20px', fontWeight: 'bold' }}>
          Total: ${pedido.reduce((acc, item) => acc + item.precio, 0)}
        </div>
        <button 
          onClick={enviarOrden} 
          style={{ background: '#27ae60', color: 'white', padding: '15px', width: '100%', border: 'none', borderRadius: '5px', marginTop: '20px', cursor: 'pointer' }}
        >
          Confirmar Pedido
        </button>
      </div>
    </div>
  );
};

export default POSMesero;