# Pruebas del proyecto final

## Herramientas utilizadas

- Node.js (node:test)
- curl
- Google Chrome
- Herramientas de desarrollador de Chrome
- MySQL

## Resultados de pruebas automatizadas

Fecha: 28 de noviembre de 2026.

| Caso de prueba | Resultado |
|---|---|
| Consulta de dias festivos | Aprobado |
| Validacion del anio | Aprobado |
| Servicio externo no disponible | Aprobado |
| Respuesta incorrecta de API | Aprobado |
| Error de conexion externa | Aprobado |
| Registro de usuarios | Aprobado |
| Registro duplicado y contrasena incorrecta | Aprobado |
| JWT y escalada de privilegios | Aprobado |
| Acceso sin token o token invalido | Aprobado |
| Permisos administrativos | Aprobado |
| Validacion de tareas | Aprobado |
| Crear tarea | Aprobado |
| Consultar tareas | Aprobado |
| Actualizar tarea | Aprobado |
| Privacidad de tareas | Aprobado |
| Eliminar tarea | Aprobado |
| Conexion real con API externa | Aprobado |

Total: 17 pruebas.
Aprobadas: 17.
Fallidas: 0.
Omitidas: 0.

## Verificacion de endpoints con curl

- Tareas sin autenticacion: HTTP 401.
- Administracion sin autenticacion: HTTP 401.
- Festivos sin autenticacion: HTTP 401.

## Pruebas manuales

- Registro e inicio de sesion.
- Cierre de sesion.
- Navegacion entre pantallas.
- Busqueda y filtros de tareas.
- Persistencia de informacion.
- Panel administrativo.
- Conversion de dias festivos en tareas.
- Diseno responsivo en simulador de iPhone.

## Correcciones y mejoras realizadas

- Separacion de rutas y controladores.
- Centralizacion de la conexion a MySQL.
- Configuracion segura de variables de entorno.
- Implementacion de roles y permisos.
- Validacion de solicitudes a la API externa.
- Ajustes de interfaz para dispositivos moviles.
- Mejora de la posicion del boton de cierre de sesion.

La ejecucion documentada de las 17 pruebas
automatizadas termino sin fallos.


## Auditoria de seguridad

Se revisaron las dependencias mediante npm audit.

- Backend: 0 vulnerabilidades detectadas.
- Frontend: 2 vulnerabilidades moderadas en React Router.
- Correccion: actualizacion de React Router DOM a 7.18.7.
- Resultado posterior: 0 vulnerabilidades detectadas.
- Compilacion y navegacion verificadas correctamente.

