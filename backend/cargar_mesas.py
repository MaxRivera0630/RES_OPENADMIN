from database import db
from models import Mesa

def inicializar_mapa_mesas(total_mesas=12):
    print(f"--- Generando Mapa de {total_mesas} Mesas ---")
    
    for i in range(1, total_mesas + 1):
        # Instanciamos el objeto
        nueva_mesa = Mesa(numero=i)
        
        # Guardamos en la colección plural 'mesas'
        db.collection('mesas').document(nueva_mesa.id).set(nueva_mesa.to_dict())
        print(f"✔ {nueva_mesa.id} lista para servicio.")

if __name__ == '__main__':
    inicializar_mapa_mesas()