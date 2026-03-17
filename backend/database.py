import firebase_admin
from firebase_admin import credentials, firestore
import os

class FirestoreClient:
    """
    Clase bajo el patrón Singleton para gestionar la conexión a Firestore.
    Aplica: Encapsulación y Abstracción.
    """
    _instance = None
    _db = None

    def __new__(cls):
        # Implementación de Singleton: Solo una conexión en toda la App
        if cls._instance is None:
            cls._instance = super(FirestoreClient, cls).__new__(cls)
            cls._initialize_firebase()
        return cls._instance

    @classmethod
    def _initialize_firebase(cls):
        try:
            # Buscamos la llave en el directorio actual (backend/)
            key_path = os.path.join(os.path.dirname(__file__), "serviceAccountKey.json")
            
            if not firebase_admin._apps:
                cred = credentials.Certificate(key_path)
                firebase_admin.initialize_app(cred)
                print("--- Firebase: App Inicializada con éxito ---")
            
            cls._db = firestore.client()
            print("--- Firestore: Cliente conectado correctamente ---")
        except Exception as e:
            print(f"Error crítico al conectar con Firebase: {e}")
            raise

    def get_db(self):
        """Método público para obtener la instancia de la base de datos."""
        return self._db

# Instancia global para ser importada por otros módulos
db_connector = FirestoreClient()
db = db_connector.get_db()