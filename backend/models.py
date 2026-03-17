from security import SecurityManager

class Insumo:
    def __init__(self, id_insumo, nombre, cantidad_actual, unidad, punto_reorden=5):
        self.id = id_insumo
        self.nombre = nombre
        self.cantidad_actual = cantidad_actual
        self.unidad = unidad
        self.punto_reorden = punto_reorden

    def to_dict(self):
        # Encapsulamos la conversión a diccionario para Firebase
        return {
            "nombre": self.nombre,
            "cantidad_actual": self.cantidad_actual,
            "unidad": self.unidad,
            "punto_reorden": self.punto_reorden
        }

# En models.py, actualiza la clase Usuario:
class Usuario:
    def __init__(self, nombre, rol, pin_plano, sucursal="Parrilla La Cabaña Suiza"):
        self.nombre = nombre
        self.rol = rol
        # El PIN se guarda cifrado inmediatamente 
        self.pin_hash = SecurityManager.hash_pin(pin_plano)
        self.sucursal = sucursal

    def to_dict(self):
        return {
            "nombre": self.nombre,
            "rol": self.rol,
            "pin_hash": self.pin_hash, # Solo guardamos el hash 
            "sucursal": self.sucursal,
            "activo": True
        }

class Producto:
    def __init__(self, nombre, precio, categoria, receta):
        self.nombre = nombre
        self.precio = precio
        self.categoria = categoria
        self.receta = receta  # Diccionario {insumo_id: cantidad}

    def generar_id(self):
        # Convierte "Tacos de Bistec" en "tacos_de_bistec"
        return self.nombre.lower().replace(" ", "_")

    def to_dict(self):
        return {
            "nombre": self.nombre,
            "precio": self.precio,
            "categoria": self.categoria,
            "receta": self.receta
        }

class Mesa:
    def __init__(self, numero, capacidad=4):
        self.id = f"mesa_{numero}"
        self.numero = numero
        self.capacidad = capacidad
        self.estado = "libre"  # libre, ocupada, sucia, reservada

    def to_dict(self):
        return {
            "numero": self.numero,
            "capacidad": self.capacidad,
            "estado": self.estado
        }