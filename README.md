# Diario de lectura

Un diario personal en español para anotar, día a día, lo que leíste y lo que te quedó de cada libro.

- Login con email (contraseña o enlace al correo).
- Buscás libros en el catálogo de Project Gutenberg (vía Gutenberg API) o los cargás a mano.
- Una entrada por día y libro: texto, páginas leídas y etiquetas.
- Diario con búsqueda por texto, libro y etiqueta; tira de 7 días y racha; repaso semanal y mensual.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Supabase (Postgres + Auth) · Zod · Vitest · hosting en Vercel.

## Cómo usarlo (paso a paso)

### 1. Requisitos

- [Node.js](https://nodejs.org) 20 o superior (incluye `npm`) y [Git](https://git-scm.com).
- Una cuenta gratis en [Supabase](https://supabase.com) (base de datos y login).
- Una cuenta gratis en [RapidAPI](https://rapidapi.com) suscripta al plan gratuito de
  [Project Gutenberg Free Books API](https://rapidapi.com/search/project%20gutenberg%20free%20books%20api) (catálogo de libros).
- Opcional, para publicarlo en internet: una cuenta gratis en [Vercel](https://vercel.com).

### 2. Descargar el proyecto

```bash
git clone https://github.com/gonzagustin10/diario-de-lectura.git
cd diario-de-lectura
npm install
```

(Si el repositorio es privado, tenés que haber iniciado sesión en GitHub con una cuenta con acceso.)

### 3. Crear la base de datos en Supabase

1. En Supabase creá un proyecto nuevo.
2. Abrí *SQL Editor*, pegá todo el contenido de
   [`supabase/migrations/20261226000001_init.sql`](supabase/migrations/20261226000001_init.sql) y ejecutalo.
   Crea las tablas `books` y `reading_entries` con sus reglas de seguridad (RLS).
3. En *Project Settings → API* copiá la **Project URL** y la clave **publishable** (empieza con `sb_publishable_`).
4. En *Authentication → Providers* dejá activado **Email**.

### 4. Variables de entorno

```bash
cp .env.example .env.local     # en Windows (PowerShell): copy .env.example .env.local
```

Abrí `.env.local` y completá los valores (este archivo nunca se sube a git):

| Variable | Qué es |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto de Supabase |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Clave pública (publishable) de Supabase |
| `RAPIDAPI_KEY` | Tu clave de RapidAPI. **Secreta: solo se usa en el servidor.** |
| `RAPIDAPI_HOST` | `project-gutenberg-free-books-api1.p.rapidapi.com` (ya viene completa) |

### 5. Ejecutarlo

```bash
npm run dev
```

Abrí <http://localhost:3000>, creá tu cuenta con email y contraseña y empezá a cargar libros.
En desarrollo, para que funcione el enlace por correo, agregá `http://localhost:3000/auth/callback`
en *Authentication → URL Configuration → Redirect URLs* de Supabase.

### 6. Publicarlo (opcional)

1. Subí el código a tu propio repositorio de GitHub e importalo en Vercel.
2. En Vercel, cargá las cuatro variables de la tabla de arriba.
3. Seguí con la sección *Configuración en Supabase al publicar* (más abajo).

## Scripts

- `npm run dev`: servidor de desarrollo
- `npm run build`: build de producción
- `npm test`: tests (Vitest)
- `npm run typecheck` y `npm run lint`

## Estructura

```
src/
  app/                 rutas: (auth) login y registro, (app) Hoy, Diario, Biblioteca, Libro, Repaso
  features/
    auth/  books/  entries/  catalog/
      actions.ts       Server Actions (casos de uso, validadas con Zod)
      repository.ts    acceso a Supabase
      schema.ts        esquemas Zod
  components/          sistema de diseño (sello, botones, campos, navegación)
  lib/                 clientes de Supabase, sesión, fechas
supabase/migrations/   esquema SQL con reglas RLS
```

`features/catalog` define la interfaz `BookCatalogProvider`; hoy la implementa `GutenbergApiProvider`.
Si el servicio dejara de funcionar se reemplaza sin tocar el resto de la app.

## Base de datos

Las tablas `books` y `reading_entries` tienen RLS: cada usuario solo ve y modifica lo suyo.
El esquema está en `supabase/migrations/`.

## Configuración en Supabase al publicar

En el panel de Supabase, en *Authentication → URL Configuration*, poné la URL de producción como
**Site URL** y agregá `https://TU-DOMINIO/auth/callback` en **Redirect URLs**. Sin esto, los enlaces de
los emails (confirmar cuenta, enlace de acceso) no vuelven a la app.

## Diseño

El sistema visual (papeleta de préstamo con sellos de fecha) está en `DESIGN.md` y el contexto del
producto en `PRODUCT.md`. Se trabajó con [Impeccable](https://github.com/pbakaus/impeccable).

## Notas sobre Gutenberg API

Es un servicio de terceros (no oficial) distribuido por RapidAPI. En el plan gratis tiene un límite de
pedidos por minuto, por eso la app cachea las búsquedas y muestra un aviso si se alcanza. La API no filtra
por idioma: la mayoría del catálogo está en inglés.
