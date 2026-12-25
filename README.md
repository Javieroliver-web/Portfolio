# Portfolio de Francisco Javier Párraga Oliver

Mi web personal: quién soy, mi experiencia, mis estudios y mis proyectos.

**Verla: <https://portfolio-javieroliver-web.vercel.app/>**

Está hecha con HTML, CSS y JavaScript, sin frameworks ni compilación, y con una
API pequeña en Node.js.

## Qué tiene

- Español e inglés, modo claro y oscuro y cuatro colores.
- Proyectos con búsqueda, filtros y orden por fecha.
- Formulario de contacto (Formspree) y CV en PDF.
- Se maneja con teclado y lector de pantalla, y respeta «reducir movimiento».

## Cómo está organizado

| Carpeta | Qué hay |
| --- | --- |
| `index.html`, `css/`, `js/` | La web. Cada parte tiene su módulo en `js/modules/`; los textos de los dos idiomas están en `translations.js`. |
| `api/` | Funciones de Vercel: avisos de visitas y clics, y errores de JavaScript, a Discord. |
| `tests/` | Pruebas de la API y de los textos. |

## Arrancarla en tu PC

```bash
npx serve .
```

La web funciona así entera, menos la API. Para probar también la API hace falta
la CLI de Vercel (`vercel dev`) y las direcciones de los canales de Discord en
variables de entorno: `DISCORD_WEBHOOK_URL`, `DISCORD_PROJECT_WEBHOOK_URL`,
`DISCORD_SOCIAL_WEBHOOK_URL`, `DISCORD_CV_WEBHOOK_URL` y
`DISCORD_ERRORS_WEBHOOK_URL`.

## Pruebas

```bash
npm test
```

No hay que instalar nada: usan el ejecutor de pruebas de Node (22 o superior) y
se pasan solas en cada subida con GitHub Actions.

## Qué protege la API

- Solo acepta avisos que vienen de mis webs, y un máximo por visitante cada diez
  minutos.
- La IP se guarda anonimizada.
- Lo que manda el navegador se recorta, y los valores con nombre tienen que estar
  en una lista.
- Los errores de Discord se quedan en el servidor: a quien llama no se le cuenta
  nada por dentro.
