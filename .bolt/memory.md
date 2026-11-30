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
- Sistema de categorías que asigna tipo de servicio según palabras clave (ej. contiene "laminado" → categoría `laminado`)
- Servicios se muestran en dos lugares: sección de servicios y lista para agendar cita

## Decisions, constraints & rationale

- Framework: Angular
- Categorías se asignan automáticamente por coincidencia de texto en el nombre del servicio
- Paleta global centralizada para mantener consistencia visual
- Al agregar un servicio nuevo, debe aparecer tanto en la sección de servicios como en el formulario de agendado
- Precios actuales de cejas: "Laminado de ceja" $250, "Laminado de ceja + depilación" $300

## Open questions & assumptions

- No se puede verificar visualmente la apariencia en navegador; los tonos exactos pueden variar según pantalla
- Se asume que el sistema de categorías cubre todos los servicios existentes sin necesidad de configuración manual