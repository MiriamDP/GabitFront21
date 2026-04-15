# GabitFront21
Repositorio para la migracion a Angular 21 del frontend de Gabit

# Instalacion
## Para que funcione sin Docker

1. Instalar la version de node 22. Para ello usar el instalardor que hay en el repositorio node-v22.14.0-x64.msi
Si ya tienes instalado node asegurate que tienes la version 22, angular21 tambien funciona con la version 20 o la 24.
Para el desarrollo del proyecto se ha usado la del instalador
Comprobamos la version con el comando node --version

2. Una vez tengas la version de node. El siguiente paso es entrar en el proyecto de angular e instalar angular. Tambien puedes tener angular instalado de forma global. La version usada ha sido la angular 21.1.0
    - Para hacerlo de forma global
        npm install -g @angular/cli@21.1.0
    - Para hacerlo de forma local basta con quitar la -g

Comprobamos la version con el comando ng version
3. Instalamos las dependencias con npm install

4. Listo, ya deberia estar todo preparado
5. Para lanzar angular basta con hacer npm start

## Con Docker
1. Lanzamos el docker con docker compose up -d
2. Entramos en el contendor y lanzamos npm install
3. En fichero de package.json hay que añadir en la linea 6 , aqui 
{
  "name": "gabit21",
  "version": "0.0.0",
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
donde el start --host 0.0.0.0 --poll=2000
de esta forma ya te debe hacer la recarga, aunque la linea ya estara añadida seguramente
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