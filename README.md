# VIII CIISIC 2026

Landing page del VIII Congreso Internacional de Ingenieria de Sistemas e Investigacion Cientifica de la Facultad de Ingenieria de la UNDC.

## Arquitectura

- `backend/`: API REST con Node.js, Express y MongoDB mediante Mongoose.
- `frontend/`: landing en React con Vite y Tailwind CSS.

## Configuracion

1. Instala dependencias:

```bash
npm run install:all
```

2. Crea el archivo `backend/.env` usando `backend/.env.example` como base.

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/viii_ciisic_2026
CLIENT_ORIGIN=http://localhost:5173
```

3. Ejecuta backend y frontend:

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3000`

## API

- `POST /api/registrations`: crea un registro en MongoDB.
- `GET /api/health`: verifica el estado del servidor.
