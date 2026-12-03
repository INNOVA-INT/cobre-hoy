# Cobre hoy

App para el celular con el precio del cobre (COMEX y LME), el tipo de cambio FIX publicado en el DOF y el precio del sulfato de cobre con la fórmula de compra (promedio de los últimos 15 días hábiles del mes anterior).

## Cómo instalarla

- **iPhone:** abre la dirección de la app en Safari, toca Compartir y luego «Agregar a pantalla de inicio».
- **Android:** abre la dirección en Chrome y toca «Instalar app» (o el menú ⋮ › «Agregar a la pantalla principal»).

El cálculo del sulfato pide la **clave del equipo** la primera vez. Pídesela al administrador; no se publica aquí.

## Cómo se actualiza

Todos los días, alrededor de la 1:40 pm (hora de Monterrey), una tarea automática actualiza `data.json` con el cobre COMEX, el tipo de cambio FIX publicado en el DOF y el LME. La app lee ese archivo cada vez que se abre.
