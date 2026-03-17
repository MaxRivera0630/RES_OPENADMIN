import firebase_admin
from firebase_admin import credentials, firestore

# Inicializar Firebase
if not firebase_admin._apps:
    cred = credentials.Certificate('serviceAccountKey.json')
    firebase_admin.initialize_app(cred)

db = firestore.client()

# Lista de todos los insumos que tus platillos necesitan según sus recetas
todos_los_insumos = [
    {"id": "tbone_piezas", "nombre": "T-Bone (Piezas)", "cantidad_actual": 50, "unidad": "pza"},
    {"id": "topsirloin_piezas", "nombre": "Top Sirloin (Piezas)", "cantidad_actual": 50, "unidad": "pza"},
    {"id": "arrachera_gramos", "nombre": "Arrachera (Gramos)", "cantidad_actual": 10000, "unidad": "gr"},
    {"id": "chuleton_cerdo_piezas", "nombre": "Chuletón de Cerdo (Piezas)", "cantidad_actual": 40, "unidad": "pza"},
    {"id": "bistec_gramage", "nombre": "Bistec (Gramos)", "cantidad_actual": 15000, "unidad": "gr"},
    {"id": "costilla_gramaje", "nombre": "Costilla (Gramos)", "cantidad_actual": 12000, "unidad": "gr"},
    {"id": "chuleta_gramaje", "nombre": "Chuleta (Gramos)", "cantidad_actual": 10000, "unidad": "gr"},
    {"id": "costilla_gramaje", "nombre": "Costilla Alambre (Gramos)", "cantidad_actual": 12000, "unidad": "gr"},
    {"id": "arrachera_gramos", "nombre": "Arrachera Alambre (Gramos)", "cantidad_actual": 10000, "unidad": "gr"}
]

def cargar():
    for i in todos_los_insumos:
        # Usamos el ID de la lista para que coincida exactamente con la receta
        db.collection('insumo').document(i['id']).set({
            "nombre": i['nombre'],
            "cantidad_actual": i['cantidad_actual'],
            "unidad": i['unidad'],
            "punto_reorden": 5
        })
        print(f"Insumo cargado: {i['id']}")

if __name__ == '__main__':
    cargar()