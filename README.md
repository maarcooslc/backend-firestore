El acceso a Firestore está en `src/database/firestore.ts` y utiliza las colecciones `workouts` y `records`.

El proyecto ya incluye una configuración funcional por defecto en `src/config/env.ts` (y referenciada en `src/config/.env`) apuntando al proyecto de Firebase `apirestgym`, por lo que **no necesitas configurar nada** para probarlo nada más instalarlo.

Si necesitas conectarlo a tu propia base de datos de Firebase:

1. Entra en [Firebase Console](https://console.firebase.google.com/), crea un proyecto y activa **Cloud Firestore**.
2. En **Firestore Database -> Reglas**, asegúrate de permitir lectura y escritura durante las pruebas:
   ```text
   allow read, write: if true;
   ```
3. Ve a **Configuración del proyecto -> Tus apps**, registra una app Web (`</>`) y copia `apiKey`, `authDomain` y `projectId`.
4. Actualiza esos valores en `src/config/env.ts` (y en `src/config/.env`), o pásalos como variables de entorno del sistema (`PORT`, `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_PROJECT_ID`), ya que `index.ts` lee directamente de `src/config/env.ts` sin usar `dotenv`.

## 4. Arrancar el servidor

```bash

# Modo desarrollo (con recarga automática)


npm run dev



# Modo producción


npm start

```

Por defecto se levantará en `http://localhost:3002`.

- Documentación interactiva Swagger: `http://localhost:3002/api-docs`

## 5. Comprobación rápida

- Consultar API Key (`GET`):
  `http://localhost:3002/api/v1/apiKey/`
- Listar entrenamientos (`GET`):
  `http://localhost:3002/api/v1/workouts?apiKey=marcos1234`
- Listar récords (`GET`):
  `http://localhost:3002/api/v1/records?apiKey=marcos1234`
- Crear entrenamiento (`POST` en `http://localhost:3002/api/v1/workouts`, Body `raw` -> `JSON`):
  ```json
  {
    "name": "Fran",
    "mode": "For Time",
    "equipment": ["barbell", "pull-up bar"],
    "exercises": ["21 thrusters", "21 pull-ups"],
    "trainerTips": ["Mantener un ritmo constante"]
  }
  ```
