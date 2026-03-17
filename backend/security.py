import bcrypt
from database import db

class SecurityManager:
    """
    Clase encargada de la validación de acceso y cifrado.
    Aplica: Encapsulamiento y Protección de Datos[cite: 17, 36].
    """
    
    @staticmethod
    def hash_pin(pin: str) -> str:
        # Genera un hash seguro para el PIN 
        salt = bcrypt.gensalt()
        return bcrypt.hashpw(pin.encode('utf-8'), salt).decode('utf-8')

    @staticmethod
    def verificar_acceso(pin_ingresado: str, pin_hasheado: str) -> bool:
        # Compara el PIN ingresado con el hash guardado 
        return bcrypt.checkpw(pin_ingresado.encode('utf-8'), pin_hasheado.encode('utf-8'))

    @staticmethod
    def obtener_permisos(rol: str):
        # RBAC: Control de Acceso Basado en Roles [cite: 6, 7]
        permisos = {
            "admin": ["reportes", "inventario", "usuarios", "configuracion"],
            "gerente": ["cierre_caja", "descuentos", "cancelaciones"],
            "mesero": ["pos", "mapa_mesas"],
            "cocinero": ["kds", "insumos"]
        }
        return permisos.get(rol, [])