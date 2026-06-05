<h1 align="center">Gabit · Frontend</h1>

<p align="center">
  Frontend de usuarios de <strong>Gabit</strong>, una aplicación gamificada de seguimiento de hábitos.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white" alt="Angular 21">
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Angular%20Signals-reactivity-DD0031?logo=angular&logoColor=white" alt="Angular Signals">
  <img src="https://img.shields.io/badge/RxJS-7.x-B7178C?logo=reactivex&logoColor=white" alt="RxJS">
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/REST%20API-consumer-4CAF50" alt="REST API">
  <img src="https://img.shields.io/badge/Lucide-Angular-F56565" alt="Lucide Angular">
</p>

---

## Índice

- [Descripción](#descripción)
- [Stack tecnológico](#stack-tecnológico)
- [Arquitectura](#arquitectura)
- [Modelo de datos](#modelo-de-datos)
- [Sistema de gamificación](#sistema-de-gamificación)
- [API REST](#api-rest)
- [Panel de administración](#panel-de-administración)
- [Patrones y decisiones de diseño](#patrones-y-decisiones-de-diseño)
- [Despliegue](#despliegue)
- [Estructura del proyecto](#estructura-del-proyecto)

---

## Descripción

**Gabit** es una aplicación de seguimiento de hábitos con mecánicas de gamificación: cada hábito se estructura en **niveles** que contienen **misiones**, y al completarlas el usuario progresa, desbloquea **logros** y, finalmente, completa el hábito.

Este repositorio contiene el **frontend** para los usuarios de la aplicación

---

## Stack tecnológico

| Capa | Tecnología |
|------|------------|
| Framework | Angular 21 |
| Lenguaje | Typescript 5.9 |
| Estilos | CSS 3 |
| Marcado | HTML 5 |
| Reactividad | Angular Signals + RxJS |
| Routing | Angular Router |
| Gestión de datos | RxResource |
| Iconografía | Lucide Angular |
| Comunicación con API | HttpClient (REST API) |
| Cliente HTTP | HttpClient |
| Componentes UI | Componentes standalone |
| Compilación | Angular CLI |
| Gestor de paquetes | npm |
| Entorno local | Docker / Docker Compose |
| Despliegue | AWS CodeDeploy + Apache |

---

## Arquitectura general

El frontend esta desacoplado y obteniene los datos a traves de una API REST
```
┌──────────────────────┐         ┌──────────────────────────┐
│   App cliente        │  HTTP   │   API REST               │
│   (Angular)          │ ──────► │   routes/api.php         │───────
│                      │ Bearer  │   auth:sanctum           │       |
└──────────────────────┘  token  └──────────────────────────┘       |
                                                                    │
                                                                    ▼
┌─────────────────────┐         ┌──────────────────────────┐    ┌──────────┐
│   Administrador     │  HTTP   │   Panel admin (Blade)    │───►│  MySQL   │
│   (navegador)       │ ──────► │   routes/web.php         │    │          │
│                     │ sesión  │   auth + admin           │    └──────────┘
└─────────────────────┘         └──────────────────────────┘
```
### Arquitectura de la aplicación
#### Rutas
Para las rutas se emplea un lazy loading que distingue entre las rutas públicas que no requieren autenticación, las rutas de ingreso que tampoco requieren autenticación y las rutas de hábitos que requieren estar autenticado.

Los usuarios autenticados no pueden acceder a las rutas públicas.

#### Patrón de diseño
La aplicación se basa en su mayor parte en el patrón smart-dumb component, en el que los elementos smart son las propias páginas de cada ruta y los componentes hijos que muestran la información o las recojen los componentes dumb.

Para los input se han usado tanto las entradas tradicionales de @Input para entradas al elemento que no requieren una fuerte reactividad como texto estáticos y input(signal) para elementos que requieren mayor reactividad.

También se emplea un patrón en el que el componente smart centraliza toda la información en un servicio que es el que consumen los elementos hijos para mostrar la información (Patrón Service Store). Este patrón se emplea en la página de detalles del hábito ya que los componentes hijos tambien necesitaban compartir información entre ellos y de este modo se hace de forma más directa ya que el componente padre no debe de hacer de intermediario para todas esas comunicaciones.

## Características

Las principales características y funcionalidades de la aplicación son:

- Autenticación y autorización de usuarios
- Gestión de hábitos
- Seguimiento diario
- Sistema de logros
- Biblioteca de hábitos
- Estadísticas y progreso
- Comunidad
- Paginación y filtros
- Diseño responsive
- Accesibilidad

## Despliegue

El despliegue se realiza con **AWS CodeDeploy** sobre una instancia con **Apache**. El flujo está descrito en `appspec.yml` y orquestado por los scripts de `scripts/`:

| Hook | Script | Acción |
|------|--------|--------|
| `ApplicationStop` | `stop_apache.sh` | Detiene Apache |
| `BeforeInstall` | `before_install.sh` | Preparación previa |
| `AfterInstall` | `after_install.sh` | Dependencias, permisos, migraciones |
| `ApplicationStart` | `start_server.sh` | Arranca el servidor |

El código se despliega en `/var/www/gabit`.

---

## Estructura del proyecto

```
GabitFront21/src/
├── styles                     # Aquí se definen las variables que se emplean en la aplicación para el css y el reseteo de estilos
├── environments               # Aquí se definen las variables de entorno
├── assets                     # Aquí se guardan las imágenes estáticas empleadas en la aplicación como los logros, las imágenes de la landing...
└── app                        # Aplicación Angular
    ├── auth/                  # Elementos necesarios para la autenticacion
    ├── habit/                 # Elementos necesarios para los hábitos
    ├── public-pages/          # Elementos necesarios para las páginas comunes
    ├── shared/                # Elementos necesarios que se comparten entre páginas y que no están relacionados con una funcionalidad específica
    └── utils/                 # Ficheros de funciones y tipos utiles para la app

La carpetas dentro de app pueden tener la siguiente estructura en función de las necesidades
carpeta                      # Carpeta para ordenar elementos comunes a una funcionalidad
├── components/                  # Componentes que se usan en las páginas padre del "modulo"
├── interfaces/                  # Interfaces que se usan en los servicios y componentes del "modulo"
├── layout/                      # Maquetación de los elementos comunes a todas las páginas de un modulo
├── mapper/                      # Funciones que mapean las respuestas y peticiones hacia y desde el backend en caso necesario
├── services/                    # Servicios que se emplean en el "modulo"
├── types/                       # Tipos de datos estáticos que se emplean en el "modulo"
├── guards/                      # Guardas que se emplean en la aplicación
├── pipes/                       # Pipes personalizados para el formateo de datos
├── validators/                  # Validadores de datos personalizados para formularios
├── styles/                      # Hojas de estilo que se comparten entre componentes
├── interceptors/                # Interceptores para las peticiones http
└── pages/                       # Elementos smart que maquetan el contenido de las diferentes rutas. Pueden contener subcarpetas como las anteriores para elementos específicos que solo se usen en dicho componente

Algunas de las carpetas anteriores pueden o no estar presente según las necesidades
```
---

## Intalación
La instalación local del proyecto se puede hacer con Docker o teniendo angular instalado en el ordenador.
### Con Docker
Se require tener
- Docker
Tras clonar el repositorio para lanzar la aplicacion con Docker es necesario abrir una terminal y desde la raiz del proyecto lanzar el comando <code>docker compose up -d</code>

Tras tener levantados los contendores entraremos en el contendor con
<code>docker exec -it gabit21 bash</code>
Una vez dentro del contenedor la primera vez tendremos que instalar las dependencias mediante
<code>npm install</code>
Tras instalar las dependencias ya podemos lanzar la aplicación en local con
<code>npm start</code>
Si no se lanzase en localhost:4200, sustituir la linea 6 del package.json por esta
<code>"start": "ng serve --host 0.0.0.0 --poll=2000"</code>

### Sin Docker
Si se prefiere hacer sin Docker hay que seguir los siguientes pasos, tras clonar el repositorio. Es necesario tener instalado node en la version 22 al menos.
También es necesario tener instalada CLI de Angular en la version 21
En la terminal desde la raiz del repositorio hacemos <code>npm install</code> para instalar las dependencias.
Tras esto ya podemos desplegar en local con <code>npm install</code>

Con cualquiera de estos metodos solo se podrán ver las páginas públicas para poder logearse será necesario tener también el repositorio de la API corriendo.
