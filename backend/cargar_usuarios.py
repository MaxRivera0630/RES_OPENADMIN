from database import db
from models import Usuario

# Lista de personal según los roles definidos en tu PDF (RBAC)
PERSONAL = [
    {"nombre": "Maximiliano", "rol": "admin", "pin": "1234"}, # [cite: 9]
    {"nombre": "Gerente Sucursal", "rol": "gerente", "pin": "5555"}, # [cite: 10]
    {"nombre": "Juan Mesero", "rol": "mesero", "pin": "1111"}, # [cite: 11]
    {"nombre": "Cocinero Principal", "rol": "cocinero", "pin": "2222"} # [cite: 12]
]

def inicializar_usuarios_seguros():
    print("--- Generando Base de Usuarios con Hashing (bcrypt) ---")
    for data in PERSONAL:
        # El modelo ahora cifra el PIN automáticamente al instanciarse
        nuevo_usuario = Usuario(
            nombre=data["nombre"], 
            rol=data["rol"], 
            pin_plano=data["pin"]
        )
        
        # Guardamos en la colección 'usuarios'
        # Usamos el nombre como ID o un ID generado para no exponer el PIN en la URL
        user_id = nuevo_usuario.nombre.lower().replace(" ", "_")
        db.collection('usuarios').document(user_id).set(nuevo_usuario.to_dict())
        print(f"✔ Usuario {nuevo_usuario.nombre} registrado (PIN Protegido).")

if __name__ == '__main__':
    inicializar_usuarios_seguros()