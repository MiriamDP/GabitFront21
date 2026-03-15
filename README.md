# GabitFront21
Repositorio para la migracion a Angular 21 del frontend de Gabit

# Instalacion
De momento este proyecto funciona sin Docker
Tendras que tener instalado la ultima version de angular, puedes hacerlo para todo tu ordenador o solo para la carpeta
Instalar las dependencias y lucide-angular con npm


# Estructura
Las rutas ya estan configuradas, ahora se hace lazy loading de distintos modulos lo cual aligera el peso de los bundles

Todas las carpetas siguen la misma estructura
    components: para añadir componentes que se usan en varias paginas del modulo
    layout: para la estructura base
    pages: para el contenido principal de cada pagina, detro de estas pueden haber capretas de components/interfaces/services si solo se usan en esa pagina
    servicies: servicios que comparten una o varias paginas del modulo
    interfaces: interfaces compartidas
    interceptor: si los hay
    guards: si los hay

En la carpeta share van elementos que se pueden usar en cualquier lugar y modulo de la app
En la carpeta utils van librerias de utilidades comunes

# Notas
Ahora las paginas de registro y login siguen el patron smart-dumb component, ya que los formularios solo envian o reciben informacion del padre pero no inetractian con servicios

# Mejoras proximas a introducir

- [] Mejorar el diseño de los mensajes de error globales y de cada input
- [] Hacer responsive la Landing
- [] Hacer responsive el registro
- [] Hacer responsive el login

# Mejoras a futuro
- [] Ahora mismo el token y el usuario se guardan en localstorage lo cual puede ser un poco seguro, de cara a mejoras en mayo seria conveniente hacerlo funcionar con cookies de backend de forma que sea este quien se encargue de validarlo todo