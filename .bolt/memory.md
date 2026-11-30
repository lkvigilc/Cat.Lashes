# Project memory

## Product intent & audience

- Sitio web de servicios de belleza especializado en cejas (laminado, depilación, diseño, etc.)
- Funcionalidades principales: catálogo de servicios con precios y sistema de agendado de citas
- Audiencia: clientes potenciales que buscan servicios de estética facial

## Brand personality & voice

- Tono cálido y cercano, enfocado en confianza y profesionalismo
- Comunicación en español
- Presentación clara de servicios y precios

## Visual design & UX direction

- Temática navideña con paleta: verde oscuro (pino), café (texto) y rojo oscuro (acento principal)
- Fondos claros en tono crema con matiz verde
- Verdes oscuros aplicados en botones, detalles y barra de desplazamiento
- Tonos café mantenidos en texto para legibilidad
- Iconos navideños dibujados a mano (SVG, sin emojis): pinos, copos de nieve, caramelos/bastones, regalos, muñecos de nieve, cascanueces — coloreados con la paleta del sitio
- Banda decorativa navideña con iconos en secciones principales (técnicas/precios, sobre, agendado)
- Hero con pinos y copos flotantes con animación suave
- Nieve cayendo sobre toda la pantalla: copos blancos con brillo suave, distintas velocidades/tamaños y deriva lateral; no bloquea clics (`pointer-events: none`)
- Tira de luces navideñas fija en el borde superior: bombillos rojo, verde y dorado con parpadeo escalonado, colgados de un alambre verde oscuro
- Sistema de categorías que asigna tipo de servicio según palabras clave (ej. contiene "laminado" → categoría `laminado`)
- Servicios se muestran en dos lugares: sección de servicios y lista para agendar cita

## Decisions, constraints & rationale

- Framework: Angular
- Categorías se asignan automáticamente por coincidencia de texto en el nombre del servicio
- Paleta global centralizada para mantener consistencia visual
- Al agregar un servicio nuevo, debe aparecer tanto en la sección de servicios como en el formulario de agendado
- Precios actuales de cejas: "Laminado de ceja" $250, "Laminado de ceja + depilación" $300
- Decoración navideña usa iconos SVG dibujados a mano en lugar de emojis para mantener coherencia visual con la paleta
- Efectos de nieve y luces son decorativos y no deben interferir con la interacción del usuario

## Open questions & assumptions

- No se puede verificar visualmente la apariencia en navegador; los tonos, posiciones y animaciones pueden variar
- Se asume que el sistema de categorías cubre todos los servicios existentes sin necesidad de configuración manual
- Tamaños y posiciones de la decoración navideña pueden requerir ajustes según pantalla
- Sugerencias navideñas adicionales pendientes de decisión del usuario: corona/moño rojo en logo o esquina, banner promocional de descuento diciembre, copos decorativos en tarjetas de servicios, trineo junto al título de agendado, contador regresivo a Navidad en barra superior