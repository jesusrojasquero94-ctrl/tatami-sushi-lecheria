# Tatami Sushi Bar · Lechería — Propuesta conceptual

Sitio web de demostración (no oficial) para presentar a restaurantes de sushi de Lechería, Anzoátegui.

## Qué incluye
- Hero interactivo con 6 platos: fondo que cambia de color, palabra gigante, plato giratorio, ingredientes flotantes con parallax, palillos animados y transición "salsa de soya".
- Cinta transportadora de sushi clicable, navegación con flechas, teclado y swipe en móvil.
- Historia, menú por categorías, experiencia y reservas que arman el mensaje de WhatsApp.
- `noindex` + `robots.txt` para que Google no lo indexe mientras sea una demo.

## Personalizar para otro restaurante
Todo está en el bloque `CONFIG` de `index.html`:
- `WHATSAPP`: número del restaurante (formato `58414XXXXXXX`).
- `DISHES`: nombre, palabra gigante, color de fondo, descripción e imagen de cada plato.
- `MENU`: categorías y platos de la carta.

## Imágenes (Higgsfield)
Coloca las fotos en `img/` con estos nombres; si una no existe, el sitio muestra la ilustración SVG:

| Archivo | Uso |
|---|---|
| `img/01-acevichado.webp` … `img/06-nigiri.webp` | Platos del hero (vista cenital, plato negro, fondo transparente) |
| `img/ambiente-barra.webp` | Sección Historia (vertical 4:5) |
| `img/exp-barra.webp`, `img/exp-sake.webp`, `img/exp-delivery.webp` | Tarjetas de Experiencia (vertical 3:4) |

Prompts sugeridos en `docs/higgsfield-prompts.md`.

## Despliegue
GitHub Pages (rama `main`, carpeta raíz) + registro CNAME en GoDaddy apuntando a `jesusrojasquero94-ctrl.github.io`.
