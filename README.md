# UNSA Campus — Reportar hallazgo

Aplicación web responsive (PWA) del módulo **«Reportar hallazgo»** del proyecto **UNSA Campus**, desarrollada para el Laboratorio 09 del curso de Diseño y Evaluación de Sistemas Interactivos (IHC) 2026-B.

Permite a un estudiante reportar un objeto hallado en el campus (foto, tipo, ubicación y descripción), consultar sus reportes y recuperarse de un envío fallido conservando el borrador. Funciona sin backend: el estado se guarda en `localStorage`.

## Características

- Flujo completo: **Inicio → Reportar → Resumen → Confirmación → Mis reportes → Detalle**.
- Búsqueda y filtros en «Mis reportes».
- Validación semántica de la ubicación y del formulario.
- Persistencia del borrador y de los reportes en `localStorage`.
- Recuperación ante fallo de conexión (reintento / borrador).
- Página de **Ayuda** con guía y preguntas frecuentes.
- Selector **Antes / Después** para comparar la versión original con la mejorada.
- Diseño responsive (móvil y escritorio) y accesible.
- PWA instalable con service worker y manifest.

## Tecnologías

- React 19 + TypeScript
- Vite 8
- React Router 7 (`HashRouter`)
- Oxlint

## Requisitos

- Node.js 20.19+ o 22.12+ (recomendado Node 22)
- npm 10+

## Desarrollo

```powershell
npm install
npm run dev
```

Abre la URL que muestra Vite (por defecto `http://localhost:5173`).

## Compilación y previsualización

```powershell
npm run build     # genera dist/
npm run preview   # sirve la compilación de producción
```

## Lint

```powershell
npm run lint
```

## Despliegue en GitHub Pages

El proyecto pensado como sitio estático. La configuración de Vite usa `base: './'`, de modo que funciona en la subruta del repositorio sin cambios.

El workflow `.github/workflows/deploy.yml` compila con Node 22 y publica `dist/` en GitHub Pages en cada push a `main`.

**Requisito único (una sola vez):** habilitar Pages en el repositorio.

1. Ve a **Settings → Pages**.
2. En **Build and deployment → Source**, selecciona **GitHub Actions**.
3. Vuelve a ejecutar el workflow (o haz un push a `main`).

> Nota: el `GITHUB_TOKEN` de Actions no puede crear el sitio de Pages por sí mismo; la opción `enablement: true` requiere un token con permisos de administración. Por eso la habilitación se hace una vez desde la interfaz.

Si el repositorio es privado y la cuenta es gratuita, GitHub Pages no está disponible; el repositorio debe ser público.

URL esperada una vez publicado:
`https://davidignaciovargaspaytan.github.io/app-web/`

## Estructura

```
src/
  components/   Layout, Icon, Modal
  context/      AppContext (estado y localStorage)
  screens/      Inicio, Reportar, Resumen, Confirmacion, MisReportes, Detalle, Ayuda
  data/         Pabellones y datos de ejemplo
  logica.ts     Reglas de negocio y validaciones
  types.ts      Tipos del dominio
public/         Manifest, service worker e iconos PWA
scripts/        Capturas y verificación con Playwright
```

## Créditos

- Sarayasi Huanaco, Jeferson Jesus
- Vargas Paytan, David Ignacio

Curso: Diseño y Evaluación de Sistemas Interactivos (IHC) — UNSA, 2026-B.
