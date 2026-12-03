# Gateworld

El sitio se publica desde este repositorio. `Gateworld_web.zip` es solo la descarga del código; Vercel y Netlify no lo usan.

Node.js 22.

## Vercel

1. Entra a [vercel.com](https://vercel.com) con tu cuenta de GitHub.
2. Add New → Project → importa `abfever2406-blip/Gateworld`.
3. No cambies el comando de build ni el directorio de salida. `vercel.json` ya los deja listos.
4. Deploy.

No hace falta base de datos. La cuenta, la agenda y el carrito se guardan en el navegador.

## Netlify

1. Entra a [app.netlify.com](https://app.netlify.com) con tu cuenta de GitHub.
2. Add new site → Import an existing project → `abfever2406-blip/Gateworld`.
3. Netlify lee `netlify.toml`: build `npm run build`, carpeta publicada `dist`, Node 22.
4. Deploy site.

No subas el zip en la pantalla de “deploy manually” si puedes conectar el repositorio. El zip incluye el proyecto original y pesa demasiado para ese formulario.
