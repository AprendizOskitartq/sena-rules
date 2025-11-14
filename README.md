# SENA Rules --- Build & Play (React)

Mini SPA construida en React para practicar componentización, props,
estado, eventos y composición usando normas básicas del Reglamento del
Aprendiz SENA.

##  Características principales

-   Lista de normas con título, categoría y descripción.
-   Búsqueda y filtrado en tiempo real.
-   Marcar normas como **Completado** (estado por tarjeta).
-   3 componentes adicionales:
    -   **CategoryFilter**: selección por categoría.
    -   **CompliantCounter**: contador global de normas cumplidas.
    -   **ProgressBar**: barra de progreso porcentual.
-   Arquitectura basada en componentes funcionales + hooks (`useState`).
-   Accesibilidad (labels, aria-labels, aria-pressed).
-   UI simple, responsiva y clara.

##  Estructura del proyecto

    src/
     ├─ components/   (opcional)
     ├─ data/         (opcional)
     ├─ App.jsx       (lógica principal y componentes)
     └─ main.jsx

## Dataset local

Las normas se encuentran en un arreglo local con:

-   `id`
-   `title`
-   `category`
-   `description`
-   `compliant` (estado interno en la app)

##  Componentes principales

-   **Header** -- Título de la app.
-   **SearchBar** -- Input controlado para búsqueda.
-   **RuleList** -- Renderiza una lista filtrada.
-   **RuleCard** -- Tarjeta reutilizable con botón compliant.
-   **CategoryFilter** -- Filtro de categoría.
-   **CompliantCounter** -- Contador global.
-   **ProgressBar** -- Avance visual.
-   **Footer**

##  Flujo de datos

-   El estado global se maneja en `<App />`.
-   Las tarjetas notifican cambios al padre mediante callbacks.
-   `query` y `category` filtran la lista en tiempo real.

##  Lógica de interacción

-   Búsqueda dinámica.
-   Filtro por categoría.
-   Toggling de cumplimiento.
-   Progreso en porcentaje

##  Decisiones de diseño

-   Componentes nuevos para reforzar composición.
-   Uso de estado global mínimo para mantener simple la arquitectura.
-   Estilos limpios para enfoque en la lógica React.


------------------------------------------------------------------------

Desarrollado como práctica del entorno SENA. Oscar Torres Quintero
