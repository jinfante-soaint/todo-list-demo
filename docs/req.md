Quiero construir una demo funcional pequeña llamada TaskFlow AI.

Es una aplicación web simple para gestionar tareas en formato Kanban. El objetivo no es crear un producto completo, sino demostrar cómo partir de una descripción funcional, derivar especificaciones pequeñas y generar una implementación funcional con IA en poco tiempo.

La aplicación debe permitir:
- Crear tareas.
- Visualizar tareas en columnas por estado.
- Cambiar el estado de una tarea mediante drag & drop entre columnas, reflejando el cambio en PostgreSQL.
- Resaltar tareas según prioridad y vencimiento.

Modelo inicial de tarea:
- id
- título
- descripción
- estado: TODO, IN_PROGRESS, DONE
- prioridad: LOW, MEDIUM, HIGH
- fecha de vencimiento opcional

Reglas funcionales:
- Una tarea nueva inicia en estado TODO.
- Una tarea puede moverse entre TODO, IN_PROGRESS y DONE.
- Las tareas HIGH deben destacarse visualmente.
- Las tareas vencidas que no estén DONE deben mostrarse como vencidas.

Restricciones:
- Mantener el alcance pequeño.
- No implementar autenticación.
- Usar un backend separado del frontend.
- Para persistencia usar PostgreSQL.
- Priorizar una UI simple, clara y demostrable.

## Principios de implementación

- Priorizar simplicidad sobre arquitectura enterprise.
- Evitar sobreingeniería.
- Preferir implementaciones directas y fáciles de demostrar.
- Minimizar dependencias innecesarias.
- Levantar frontend, backend y PostgreSQL mediante Docker Compose.
