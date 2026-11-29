# Mi Organizador

Proyecto final de Desarrollo Full Stack - Tecmilenio.

## Descripción del proyecto

Mi Organizador es una aplicación web que desarrollé
para facilitar la organización de tareas personales
y llevar un mejor control de las actividades pendientes.

## Funciones principales

- Registro e inicio de sesión.
- Creación, edición y eliminación de tareas.
- Control de tareas pendientes y terminadas.
- Búsqueda y filtrado de tareas.
- Consulta de días festivos de México.
- Panel de administración.
- Diseño adaptable a celulares y computadoras.

## Tecnologías utilizadas

- React
- React Router
- JavaScript, HTML y CSS
- Node.js y Express
- MySQL
- JWT
- API Nager.Date
- GitHub
- Render
- Enzonic

## Mejoras respecto al avance

Tomando en cuenta las observaciones del profesor,
mejoré la organización de las carpetas del proyecto.

También incorporé los roles de usuario, la consulta
de días festivos, los filtros de tareas y un diseño
adaptable a diferentes tamaños de pantalla.

## Instalación y ejecución local

1. Instalar las dependencias con npm ci.
2. Ejecutar npm --prefix frontend ci.
3. Configurar el archivo .env tomando como referencia
   el archivo .env.example.
4. Preparar la base de datos MySQL e importar
   database/produccion.sql.
5. Iniciar el backend con npm start.
6. Iniciar React con npm --prefix frontend run dev.

## Pruebas realizadas

Se realizaron 17 pruebas automatizadas con node:test.
Las 17 fueron aprobadas sin errores.

Para ejecutar las pruebas se necesita el backend activo,
la base de datos local configurada y conexión a internet.

Los resultados se encuentran en docs/PRUEBAS.md.

## Seguridad

La aplicación utiliza JWT, roles de usuario,
validación de datos y protección de rutas.

Las credenciales se manejan mediante variables
de entorno y la conexión a MySQL en producción
utiliza TLS.

## Uso de inteligencia artificial

Utilicé ChatGPT como herramienta de apoyo durante
el desarrollo, la revisión del código y la solución
de errores. Las propuestas se integraron y comprobaron
mediante pruebas en el entorno local y en producción.

## Aplicación publicada

https://mi-organizador-fullstack.onrender.com

El proyecto utiliza servicios gratuitos de Render
y Enzonic, por lo que la primera carga puede tardar
cuando la aplicación ha estado inactiva.

## Información académica

Universidad Tecmilenio
Ingeniería en Desarrollo de Software
Desarrollo Full Stack
Noviembre de 2026
