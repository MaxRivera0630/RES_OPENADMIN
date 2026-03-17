from database import db
from models import Producto

# Menú corregido (IDs de insumos en minúsculas y consistentes)
menu_completo = [
    {"nombre": "T bone", "precio": 315, "categoria": "Cortes", "receta": {"tbone_pza": 1}},
    {"nombre": "Arrachera 500g", "precio": 410, "categoria": "Cortes", "receta": {"arrachera_gr": 500}},
    {"nombre": "Tacos de Bistec", "precio": 95, "categoria": "Tacos", "receta": {"bistec_gr": 200}},
    {"nombre": "Alambre de Arrachera", "precio": 180, "categoria": "Alambres", "receta": {"arrachera_gr": 200}},
    # ... sigue agregando los demás con este formato
]

def cargar_menu():
    print("--- Cargando Menú de La Cabaña Suiza ---")
    for data in menu_completo:
        p = Producto(data["nombre"], data["precio"], data["categoria"], data["receta"])
        
        # Usamos .document(id) para evitar duplicados si corres el script 2 veces
        db.collection('productos').document(p.generar_id()).set(p.to_dict())
        print(f"✔ Producto listo: {p.nombre}")

if __name__ == '__main__':
    cargar_menu()