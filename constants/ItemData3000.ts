export interface ItemData {
  title: string;
  subtitle: string;
  description: string;
  date: string;
  colorImage: any;
}

export const ITEMS: ItemData[] = [
  {
    title: "Inicio curso DAM",
    subtitle: "Presentación del ciclo",
    description: "Comienzo del primer curso de Desarrollo de Aplicaciones Multiplataforma.",
    date: "09-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Instalación entorno",
    subtitle: "Configuración inicial",
    description: "Instalación de herramientas necesarias para el desarrollo.",
    date: "10-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Introducción Java",
    subtitle: "Sintaxis básica",
    description: "Primeros pasos con el lenguaje Java y su sintaxis.",
    date: "11-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Variables y tipos",
    subtitle: "Tipos de datos",
    description: "Estudio de variables primitivas y tipos de referencia en Java.",
    date: "12-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Operadores Java",
    subtitle: "Operadores lógicos",
    description: "Uso de operadores aritméticos, lógicos y relacionales.",
    date: "13-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Estructuras condicionales",
    subtitle: "If-else y switch",
    description: "Implementación de estructuras de decisión en programas.",
    date: "16-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Bucles en Java",
    subtitle: "For, while, do-while",
    description: "Uso de estructuras iterativas para repetir código.",
    date: "17-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Programación",
    subtitle: "Java básico",
    description: "Desarrollo del primer programa en Java utilizando estructuras básicas.",
    date: "18-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Arrays en Java",
    subtitle: "Colecciones básicas",
    description: "Declaración, inicialización y uso de arrays unidimensionales.",
    date: "19-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Arrays multidimensionales",
    subtitle: "Matrices",
    description: "Trabajo con arrays de dos o más dimensiones.",
    date: "20-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Métodos en Java",
    subtitle: "Funciones",
    description: "Creación y uso de métodos para modularizar código.",
    date: "23-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Sobrecarga de métodos",
    subtitle: "Polimorfismo básico",
    description: "Definición de múltiples métodos con el mismo nombre.",
    date: "24-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entornos Desarrollo",
    subtitle: "Uso de IDEs",
    description: "Aprendizaje del uso de IntelliJ y Visual Studio Code.",
    date: "25-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Depuración de código",
    subtitle: "Debugging",
    description: "Técnicas de depuración y detección de errores.",
    date: "26-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Programación orientada a objetos",
    subtitle: "POO introducción",
    description: "Conceptos básicos de la programación orientada a objetos.",
    date: "27-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Clases y objetos",
    subtitle: "Instancias",
    description: "Definición de clases y creación de objetos en Java.",
    date: "30-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Constructores",
    subtitle: "Inicialización de objetos",
    description: "Uso de constructores para inicializar objetos.",
    date: "01-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Práctica Bases Datos",
    subtitle: "Modelo relacional",
    description: "Diseño de una base de datos relacional y normalización.",
    date: "02-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Encapsulación",
    subtitle: "Modificadores de acceso",
    description: "Uso de public, private y protected en Java.",
    date: "03-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Getters y Setters",
    subtitle: "Acceso controlado",
    description: "Implementación de métodos de acceso a atributos privados.",
    date: "04-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Herencia en Java",
    subtitle: "Relaciones entre clases",
    description: "Uso de herencia para reutilizar código.",
    date: "07-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Polimorfismo",
    subtitle: "Override y overload",
    description: "Implementación de polimorfismo en Java.",
    date: "08-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entrega UML",
    subtitle: "Diagramas",
    description: "Entrega de diagramas de clases y casos de uso.",
    date: "09-10-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Clases abstractas",
    subtitle: "Abstracción",
    description: "Definición y uso de clases abstractas.",
    date: "10-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Interfaces en Java",
    subtitle: "Contratos de métodos",
    description: "Implementación de interfaces para definir comportamientos.",
    date: "11-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Collections Framework",
    subtitle: "List, Set, Map",
    description: "Uso de colecciones en Java para almacenar datos.",
    date: "14-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "ArrayList y LinkedList",
    subtitle: "Listas dinámicas",
    description: "Diferencias y uso de ArrayList y LinkedList.",
    date: "15-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "HashMap y TreeMap",
    subtitle: "Mapas clave-valor",
    description: "Almacenamiento de datos en estructuras de mapas.",
    date: "16-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "HashSet y TreeSet",
    subtitle: "Conjuntos únicos",
    description: "Uso de sets para almacenar elementos sin duplicados.",
    date: "17-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Programación",
    subtitle: "Evaluación teórica",
    description: "Examen sobre variables, condicionales y bucles.",
    date: "18-10-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Manejo de excepciones",
    subtitle: "Try-catch-finally",
    description: "Gestión de errores en tiempo de ejecución.",
    date: "21-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Excepciones personalizadas",
    subtitle: "Custom exceptions",
    description: "Creación de excepciones propias para casos específicos.",
    date: "22-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entrada y salida",
    subtitle: "I/O en Java",
    description: "Lectura y escritura de datos desde consola.",
    date: "23-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Archivos de texto",
    subtitle: "File handling",
    description: "Manipulación de archivos de texto en Java.",
    date: "24-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Serialización",
    subtitle: "Objetos persistentes",
    description: "Convertir objetos en flujos de bytes para almacenamiento.",
    date: "25-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Marcas",
    subtitle: "HTML y CSS",
    description: "Creación de una página web estática con HTML5 y CSS3.",
    date: "28-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Estructura HTML",
    subtitle: "Etiquetas básicas",
    description: "Uso de etiquetas HTML para estructurar contenido.",
    date: "29-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Formularios HTML",
    subtitle: "Inputs y validación",
    description: "Creación de formularios interactivos en HTML.",
    date: "30-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CSS básico",
    subtitle: "Selectores y propiedades",
    description: "Aplicación de estilos básicos con CSS.",
    date: "31-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Modelo de caja CSS",
    subtitle: "Box model",
    description: "Entender margin, border, padding y content.",
    date: "04-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Introducción SQL",
    subtitle: "Consultas básicas",
    description: "Primeras consultas SELECT, INSERT y UPDATE.",
    date: "05-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cláusula WHERE",
    subtitle: "Filtrado de datos",
    description: "Uso de WHERE para filtrar resultados en consultas.",
    date: "06-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JOIN en SQL",
    subtitle: "Relaciones entre tablas",
    description: "Combinación de datos de múltiples tablas.",
    date: "07-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Funciones agregadas",
    subtitle: "COUNT, SUM, AVG",
    description: "Uso de funciones para cálculos en SQL.",
    date: "08-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GROUP BY y HAVING",
    subtitle: "Agrupación de datos",
    description: "Agrupar resultados y aplicar condiciones a grupos.",
    date: "11-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Trabajo Grupo",
    subtitle: "Aplicación de consola",
    description: "Desarrollo colaborativo de una aplicación en Java.",
    date: "12-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Subconsultas SQL",
    subtitle: "Queries anidadas",
    description: "Uso de subconsultas dentro de otras consultas.",
    date: "13-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Índices en bases de datos",
    subtitle: "Optimización",
    description: "Creación de índices para mejorar rendimiento.",
    date: "14-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Transacciones SQL",
    subtitle: "ACID properties",
    description: "Uso de transacciones para garantizar integridad de datos.",
    date: "15-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Vistas en SQL",
    subtitle: "Consultas guardadas",
    description: "Creación y uso de vistas para simplificar consultas.",
    date: "18-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Procedimientos almacenados",
    subtitle: "Stored procedures",
    description: "Creación de procedimientos reutilizables en la base de datos.",
    date: "19-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Control Versiones",
    subtitle: "Git y GitHub",
    description: "Uso de repositorios, commits y ramas.",
    date: "20-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Ramas en Git",
    subtitle: "Branching",
    description: "Creación y fusión de ramas en repositorios.",
    date: "21-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Merge y conflictos",
    subtitle: "Resolución de conflictos",
    description: "Manejo de conflictos al fusionar ramas.",
    date: "22-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Pull requests",
    subtitle: "Revisión de código",
    description: "Uso de pull requests para integrar cambios.",
    date: "25-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GitHub Actions",
    subtitle: "CI/CD básico",
    description: "Automatización de pruebas y despliegues.",
    date: "26-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Gitflow workflow",
    subtitle: "Flujo de trabajo",
    description: "Implementación de estrategias de branching.",
    date: "27-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tags y releases",
    subtitle: "Versiones",
    description: "Creación de versiones estables del proyecto.",
    date: "28-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Bases Datos",
    subtitle: "SQL",
    description: "Prueba práctica de consultas y diseño de tablas.",
    date: "29-11-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Flexbox CSS",
    subtitle: "Layout flexible",
    description: "Diseño de layouts responsive con Flexbox.",
    date: "02-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Grid CSS",
    subtitle: "Layout en cuadrícula",
    description: "Uso de CSS Grid para layouts complejos.",
    date: "03-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Media queries",
    subtitle: "Diseño responsive",
    description: "Adaptación de estilos según tamaño de pantalla.",
    date: "04-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Bootstrap framework",
    subtitle: "CSS framework",
    description: "Uso de Bootstrap para desarrollo rápido.",
    date: "05-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JavaScript introducción",
    subtitle: "Sintaxis básica",
    description: "Primeros pasos con JavaScript en el navegador.",
    date: "06-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "DOM manipulation",
    subtitle: "Interacción con HTML",
    description: "Manipulación del DOM con JavaScript.",
    date: "09-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Proyecto Web",
    subtitle: "Web responsive",
    description: "Adaptación de la web a dispositivos móviles.",
    date: "10-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Eventos JavaScript",
    subtitle: "Event listeners",
    description: "Manejo de eventos del usuario en páginas web.",
    date: "11-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Promesas JavaScript",
    subtitle: "Asincronía",
    description: "Uso de promesas para operaciones asíncronas.",
    date: "12-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Async/Await",
    subtitle: "Sintaxis moderna",
    description: "Simplificación de código asíncrono.",
    date: "13-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Fetch API",
    subtitle: "Peticiones HTTP",
    description: "Realizar peticiones a APIs externas.",
    date: "16-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JSON en JavaScript",
    subtitle: "Formato de datos",
    description: "Trabajo con objetos JSON en JavaScript.",
    date: "17-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Notas Evaluación",
    subtitle: "Resultados",
    description: "Publicación de notas de la primera evaluación.",
    date: "18-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LocalStorage",
    subtitle: "Almacenamiento local",
    description: "Guardar datos en el navegador del usuario.",
    date: "19-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SessionStorage",
    subtitle: "Almacenamiento temporal",
    description: "Uso de almacenamiento de sesión en navegadores.",
    date: "20-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cookies JavaScript",
    subtitle: "Datos persistentes",
    description: "Creación y gestión de cookies.",
    date: "23-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Vacaciones Navidad",
    subtitle: "Descanso",
    description: "Periodo de vacaciones navideñas.",
    date: "24-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Año Nuevo",
    subtitle: "Celebración",
    description: "Inicio del nuevo año.",
    date: "01-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Segunda Evaluación",
    subtitle: "Nuevos contenidos",
    description: "Comienzo de nuevos temas y módulos.",
    date: "08-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "TypeScript introducción",
    subtitle: "JavaScript tipado",
    description: "Primeros pasos con TypeScript.",
    date: "09-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tipos en TypeScript",
    subtitle: "Type system",
    description: "Sistema de tipos estático en TypeScript.",
    date: "10-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Interfaces TypeScript",
    subtitle: "Contratos de objetos",
    description: "Definición de estructuras de datos con interfaces.",
    date: "13-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Generics TypeScript",
    subtitle: "Tipos genéricos",
    description: "Uso de generics para código reutilizable.",
    date: "14-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Introducción Android",
    subtitle: "Apps móviles",
    description: "Primer contacto con Android Studio.",
    date: "15-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "XML en Android",
    subtitle: "Diseño de layouts",
    description: "Creación de interfaces con XML.",
    date: "16-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Componentes Android",
    subtitle: "Views y ViewGroups",
    description: "Uso de componentes básicos de UI.",
    date: "17-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ConstraintLayout",
    subtitle: "Layout avanzado",
    description: "Diseño de interfaces con ConstraintLayout.",
    date: "20-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "RecyclerView",
    subtitle: "Listas eficientes",
    description: "Implementación de listas optimizadas en Android.",
    date: "21-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Intents Android",
    subtitle: "Navegación entre Activities",
    description: "Uso de Intents para navegación.",
    date: "22-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Fragments Android",
    subtitle: "UI modular",
    description: "Creación de interfaces modulares con Fragments.",
    date: "23-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SharedPreferences",
    subtitle: "Almacenamiento local",
    description: "Guardar preferencias del usuario en Android.",
    date: "24-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Práctica Android",
    subtitle: "Activities",
    description: "Creación de una app con varias pantallas.",
    date: "27-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SQLite en Android",
    subtitle: "Base de datos local",
    description: "Uso de SQLite para almacenamiento persistente.",
    date: "28-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Room Database",
    subtitle: "ORM Android",
    description: "Uso de Room para acceso a base de datos.",
    date: "29-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "MVVM Architecture",
    subtitle: "Patrón arquitectónico",
    description: "Implementación del patrón MVVM en Android.",
    date: "30-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LiveData y ViewModel",
    subtitle: "Arquitectura Android",
    description: "Gestión de datos con LiveData y ViewModel.",
    date: "31-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Coroutines Kotlin",
    subtitle: "Programación asíncrona",
    description: "Uso de coroutines para tareas en background.",
    date: "03-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retrofit Android",
    subtitle: "Cliente HTTP",
    description: "Consumo de APIs REST con Retrofit.",
    date: "04-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Marcas",
    subtitle: "XML",
    description: "Examen sobre XML, DTD y XSD.",
    date: "05-02-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Glide y Picasso",
    subtitle: "Carga de imágenes",
    description: "Uso de librerías para cargar imágenes en Android.",
    date: "06-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Material Design",
    subtitle: "Diseño Android",
    description: "Implementación de componentes Material Design.",
    date: "07-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Navigation Component",
    subtitle: "Navegación Android",
    description: "Uso del Navigation Component para navegación.",
    date: "10-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "WorkManager",
    subtitle: "Tareas en background",
    description: "Programación de tareas diferidas en Android.",
    date: "11-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Notifications Android",
    subtitle: "Notificaciones push",
    description: "Implementación de notificaciones en Android.",
    date: "12-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firebase introducción",
    subtitle: "Backend as a service",
    description: "Configuración inicial de Firebase en Android.",
    date: "13-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Proyecto Bases Datos",
    subtitle: "CRUD",
    description: "Implementación de operaciones CRUD completas.",
    date: "14-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Firebase Authentication",
    subtitle: "Autenticación usuarios",
    description: "Implementación de login con Firebase.",
    date: "17-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firestore Database",
    subtitle: "Base de datos NoSQL",
    description: "Uso de Firestore para almacenar datos.",
    date: "18-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Firebase Storage",
    subtitle: "Almacenamiento de archivos",
    description: "Subida y descarga de archivos con Firebase Storage.",
    date: "19-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firebase Cloud Messaging",
    subtitle: "Notificaciones push",
    description: "Envío de notificaciones push con FCM.",
    date: "20-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Testing unitario",
    subtitle: "JUnit",
    description: "Creación de tests unitarios con JUnit.",
    date: "21-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Trabajo Acceso Datos",
    subtitle: "Ficheros",
    description: "Lectura y escritura de ficheros en Java.",
    date: "24-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Testing instrumentado",
    subtitle: "Espresso",
    description: "Tests de UI con Espresso en Android.",
    date: "25-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Mocking con Mockito",
    subtitle: "Tests con mocks",
    description: "Uso de Mockito para crear mocks en tests.",
    date: "26-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Code coverage",
    subtitle: "Cobertura de código",
    description: "Medición de cobertura de tests.",
    date: "27-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Continuous Integration",
    subtitle: "CI/CD pipelines",
    description: "Configuración de pipelines de integración continua.",
    date: "28-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Gradle build system",
    subtitle: "Automatización build",
    description: "Configuración avanzada de Gradle.",
    date: "03-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ProGuard y R8",
    subtitle: "Ofuscación de código",
    description: "Optimización y ofuscación de apps Android.",
    date: "04-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "App signing",
    subtitle: "Firma de aplicaciones",
    description: "Generación de keystore y firma de APK.",
    date: "05-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Play Store publishing",
    subtitle: "Publicación apps",
    description: "Pasos para publicar app en Google Play Store.",
    date: "06-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Examen Android",
    subtitle: "Evaluación práctica",
    description: "Desarrollo de una app funcional durante el examen.",
    date: "07-03-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "React Native introducción",
    subtitle: "Apps multiplataforma",
    description: "Primeros pasos con React Native.",
    date: "10-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Componentes React Native",
    subtitle: "View, Text, Image",
    description: "Uso de componentes básicos de React Native.",
    date: "11-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Estado y Props",
    subtitle: "Manejo de datos",
    description: "Gestión de estado y props en React Native.",
    date: "12-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Hooks React",
    subtitle: "useState y useEffect",
    description: "Uso de hooks en componentes funcionales.",
    date: "13-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "React Navigation",
    subtitle: "Navegación entre pantallas",
    description: "Implementación de navegación en React Native.",
    date: "14-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Final",
    subtitle: "Aplicación completa",
    description: "Inicio del proyecto integrador de todos los módulos.",
    date: "17-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "FlatList y SectionList",
    subtitle: "Listas optimizadas",
    description: "Renderizado eficiente de listas en React Native.",
    date: "18-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AsyncStorage",
    subtitle: "Almacenamiento local",
    description: "Guardar datos localmente en React Native.",
    date: "19-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Axios React Native",
    subtitle: "Cliente HTTP",
    description: "Consumo de APIs con Axios.",
    date: "20-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Context API",
    subtitle: "Estado global",
    description: "Manejo de estado global con Context.",
    date: "21-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Redux introducción",
    subtitle: "State management",
    description: "Gestión de estado con Redux.",
    date: "24-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Redux Toolkit",
    subtitle: "Redux moderno",
    description: "Uso de Redux Toolkit para simplificar Redux.",
    date: "25-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Styled Components",
    subtitle: "CSS en JS",
    description: "Estilizado de componentes con Styled Components.",
    date: "26-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Animaciones React Native",
    subtitle: "Animated API",
    description: "Creación de animaciones fluidas.",
    date: "27-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Gestos táctiles",
    subtitle: "PanResponder",
    description: "Manejo de gestos del usuario.",
    date: "28-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cámara y galería",
    subtitle: "Acceso multimedia",
    description: "Uso de cámara y acceso a galería de fotos.",
    date: "31-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Revisión Proyecto",
    subtitle: "Correcciones",
    description: "Mejoras y correcciones del proyecto final.",
    date: "02-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Geolocalización",
    subtitle: "GPS y mapas",
    description: "Uso de geolocalización en apps móviles.",
    date: "03-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Push Notifications",
    subtitle: "Notificaciones remotas",
    description: "Implementación de notificaciones push.",
    date: "04-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Deep linking",
    subtitle: "Enlaces profundos",
    description: "Navegación a pantallas específicas desde enlaces.",
    date: "07-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Biometría",
    subtitle: "Touch ID y Face ID",
    description: "Autenticación biométrica en apps.",
    date: "08-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Seguridad en apps",
    subtitle: "Best practices",
    description: "Prácticas de seguridad en desarrollo móvil.",
    date: "09-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Optimización rendimiento",
    subtitle: "Performance tuning",
    description: "Técnicas para mejorar rendimiento de apps.",
    date: "10-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Memory leaks",
    subtitle: "Gestión de memoria",
    description: "Detección y corrección de fugas de memoria.",
    date: "11-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Crashlytics",
    subtitle: "Monitoreo de errores",
    description: "Implementación de herramientas de monitoreo.",
    date: "14-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Analytics",
    subtitle: "Seguimiento de usuarios",
    description: "Implementación de analytics en apps.",
    date: "15-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "A/B Testing",
    subtitle: "Experimentación",
    description: "Pruebas A/B para optimizar experiencia.",
    date: "16-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "App Store Optimization",
    subtitle: "ASO",
    description: "Optimización para tiendas de aplicaciones.",
    date: "17-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Monetización apps",
    subtitle: "Modelos de negocio",
    description: "Estrategias de monetización de aplicaciones.",
    date: "18-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Entrega Final",
    subtitle: "Proyecto DAM",
    description: "Entrega definitiva del proyecto final.",
    date: "21-04-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "In-App Purchases",
    subtitle: "Compras integradas",
    description: "Implementación de compras dentro de la app.",
    date: "22-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Subscripciones",
    subtitle: "Modelo suscripción",
    description: "Implementación de sistema de suscripciones.",
    date: "23-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AdMob",
    subtitle: "Publicidad móvil",
    description: "Integración de anuncios con AdMob.",
    date: "24-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GDPR compliance",
    subtitle: "Protección datos",
    description: "Cumplimiento de regulaciones de privacidad.",
    date: "25-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Accesibilidad apps",
    subtitle: "Inclusión",
    description: "Diseño de apps accesibles para todos.",
    date: "28-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Internacionalización",
    subtitle: "i18n",
    description: "Soporte de múltiples idiomas en apps.",
    date: "29-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Localización",
    subtitle: "l10n",
    description: "Adaptación de apps a diferentes regiones.",
    date: "30-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Dark mode",
    subtitle: "Modo oscuro",
    description: "Implementación de tema oscuro en apps.",
    date: "02-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Adaptive layouts",
    subtitle: "Diseño adaptativo",
    description: "Interfaces que se adaptan a diferentes tamaños.",
    date: "05-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Presentación Proyecto",
    subtitle: "Defensa",
    description: "Exposición del proyecto delante del profesorado.",
    date: "06-05-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "WebView Android",
    subtitle: "Contenido web",
    description: "Integración de contenido web en apps nativas.",
    date: "07-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Hybrid apps",
    subtitle: "Apps híbridas",
    description: "Desarrollo de aplicaciones híbridas.",
    date: "08-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "PWA introducción",
    subtitle: "Progressive Web Apps",
    description: "Creación de Progressive Web Apps.",
    date: "09-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Service Workers",
    subtitle: "Funcionamiento offline",
    description: "Implementación de funcionalidad offline.",
    date: "12-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "App manifest",
    subtitle: "Configuración PWA",
    description: "Configuración de manifest para PWA.",
    date: "13-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cache strategies",
    subtitle: "Estrategias de caché",
    description: "Diferentes estrategias de caché en PWA.",
    date: "14-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Background sync",
    subtitle: "Sincronización background",
    description: "Sincronización de datos en segundo plano.",
    date: "15-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Web App Install",
    subtitle: "Instalación PWA",
    description: "Prompts de instalación de PWA.",
    date: "16-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Webpack configuración",
    subtitle: "Module bundler",
    description: "Configuración avanzada de Webpack.",
    date: "19-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Babel transpiler",
    subtitle: "JavaScript moderno",
    description: "Uso de Babel para compatibilidad.",
    date: "20-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ESLint y Prettier",
    subtitle: "Code quality",
    description: "Herramientas para mantener calidad de código.",
    date: "21-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Husky y hooks",
    subtitle: "Git hooks",
    description: "Automatización con hooks de Git.",
    date: "22-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Code review",
    subtitle: "Revisión de código",
    description: "Mejores prácticas para code review.",
    date: "23-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Pair programming",
    subtitle: "Programación en pareja",
    description: "Técnicas de pair programming.",
    date: "26-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Agile metodologías",
    subtitle: "Scrum y Kanban",
    description: "Introducción a metodologías ágiles.",
    date: "27-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Sprint planning",
    subtitle: "Planificación Scrum",
    description: "Cómo planificar sprints efectivamente.",
    date: "28-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Daily standups",
    subtitle: "Reuniones diarias",
    description: "Organización de daily standups.",
    date: "29-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retrospectivas",
    subtitle: "Mejora continua",
    description: "Cómo realizar retrospectivas efectivas.",
    date: "30-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "User stories",
    subtitle: "Historias de usuario",
    description: "Redacción de user stories efectivas.",
    date: "02-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Estimation técnicas",
    subtitle: "Planning poker",
    description: "Técnicas de estimación en equipos.",
    date: "03-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Velocity tracking",
    subtitle: "Seguimiento velocidad",
    description: "Medición de velocidad del equipo.",
    date: "04-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Burndown charts",
    subtitle: "Gráficos de progreso",
    description: "Uso de burndown charts en Scrum.",
    date: "05-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Technical debt",
    subtitle: "Deuda técnica",
    description: "Gestión de deuda técnica en proyectos.",
    date: "06-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Refactoring",
    subtitle: "Mejora de código",
    description: "Técnicas de refactoring de código.",
    date: "09-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Design patterns",
    subtitle: "Patrones de diseño",
    description: "Patrones de diseño comunes en desarrollo.",
    date: "10-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SOLID principles",
    subtitle: "Principios SOLID",
    description: "Aplicación de principios SOLID en código.",
    date: "11-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Clean code",
    subtitle: "Código limpio",
    description: "Prácticas para escribir código limpio.",
    date: "12-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Documentation",
    subtitle: "Documentación técnica",
    description: "Cómo documentar proyectos efectivamente.",
    date: "13-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API documentation",
    subtitle: "Swagger y OpenAPI",
    description: "Documentación de APIs con herramientas.",
    date: "16-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "README best practices",
    subtitle: "Archivos README",
    description: "Cómo escribir buenos archivos README.",
    date: "17-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Logging y monitoring",
    subtitle: "Observabilidad",
    description: "Implementación de logging y monitoring.",
    date: "18-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Error handling",
    subtitle: "Manejo de errores",
    description: "Estrategias de manejo de errores.",
    date: "19-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Fin Curso",
    subtitle: "DAM 1º",
    description: "Finalización del curso académico.",
    date: "20-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ceremonia graduación",
    subtitle: "Entrega diplomas",
    description: "Ceremonia de graduación del curso.",
    date: "23-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Portfolio development",
    subtitle: "Portafolio profesional",
    description: "Creación de portafolio de proyectos.",
    date: "24-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CV técnico",
    subtitle: "Curriculum vitae",
    description: "Elaboración de CV técnico para desarrolladores.",
    date: "25-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LinkedIn optimization",
    subtitle: "Perfil profesional",
    description: "Optimización de perfil de LinkedIn.",
    date: "26-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GitHub profile",
    subtitle: "Perfil GitHub",
    description: "Mejora de perfil de GitHub para empleabilidad.",
    date: "27-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Technical interviews",
    subtitle: "Entrevistas técnicas",
    description: "Preparación para entrevistas técnicas.",
    date: "30-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Coding challenges",
    subtitle: "Desafíos de código",
    description: "Práctica con desafíos de programación.",
    date: "01-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Algorithm practice",
    subtitle: "Algoritmos",
    description: "Práctica de algoritmos comunes.",
    date: "02-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Data structures review",
    subtitle: "Estructuras de datos",
    description: "Repaso de estructuras de datos fundamentales.",
    date: "03-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "System design",
    subtitle: "Diseño de sistemas",
    description: "Introducción al diseño de sistemas escalables.",
    date: "04-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Behavioral interviews",
    subtitle: "Entrevistas conductuales",
    description: "Preparación para preguntas conductuales.",
    date: "07-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Networking events",
    subtitle: "Eventos de networking",
    description: "Asistencia a eventos profesionales.",
    date: "08-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tech meetups",
    subtitle: "Encuentros tecnológicos",
    description: "Participación en meetups locales.",
    date: "09-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Open source contributions",
    subtitle: "Contribuciones OSS",
    description: "Cómo contribuir a proyectos open source.",
    date: "10-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Hackathons",
    subtitle: "Maratones de programación",
    description: "Participación en hackathons.",
    date: "11-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Side projects",
    subtitle: "Proyectos personales",
    description: "Desarrollo de proyectos personales.",
    date: "14-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Blog técnico",
    subtitle: "Escritura técnica",
    description: "Inicio de blog técnico personal.",
    date: "15-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tech talks",
    subtitle: "Charlas técnicas",
    description: "Preparación de charlas técnicas.",
    date: "16-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Mentorship",
    subtitle: "Mentoría",
    description: "Programas de mentoría para principiantes.",
    date: "17-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Community building",
    subtitle: "Construcción comunidad",
    description: "Participación en comunidades tech.",
    date: "18-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Continuous learning",
    subtitle: "Aprendizaje continuo",
    description: "Estrategias para seguir aprendiendo.",
    date: "21-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Online courses",
    subtitle: "Cursos online",
    description: "Plataformas de aprendizaje recomendadas.",
    date: "22-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tech podcasts",
    subtitle: "Podcasts tecnológicos",
    description: "Podcasts recomendados para desarrolladores.",
    date: "23-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tech books",
    subtitle: "Libros técnicos",
    description: "Libros imprescindibles para desarrolladores.",
    date: "24-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Certifications",
    subtitle: "Certificaciones",
    description: "Certificaciones relevantes para la carrera.",
    date: "25-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Specializations",
    subtitle: "Especializaciones",
    description: "Áreas de especialización en desarrollo.",
    date: "28-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Backend development",
    subtitle: "Desarrollo backend",
    description: "Profundización en desarrollo backend.",
    date: "29-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Frontend development",
    subtitle: "Desarrollo frontend",
    description: "Especialización en desarrollo frontend.",
    date: "30-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Full stack development",
    subtitle: "Desarrollo full stack",
    description: "Camino del desarrollador full stack.",
    date: "31-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Mobile development",
    subtitle: "Desarrollo móvil",
    description: "Especialización en desarrollo móvil.",
    date: "01-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "DevOps engineering",
    subtitle: "Ingeniería DevOps",
    description: "Introducción a la ingeniería DevOps.",
    date: "04-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cloud computing",
    subtitle: "Computación en nube",
    description: "Fundamentos de cloud computing.",
    date: "05-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AWS introducción",
    subtitle: "Amazon Web Services",
    description: "Primeros pasos con AWS.",
    date: "06-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Azure introducción",
    subtitle: "Microsoft Azure",
    description: "Fundamentos de Azure.",
    date: "07-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Google Cloud Platform",
    subtitle: "GCP",
    description: "Introducción a Google Cloud Platform.",
    date: "08-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Containerization",
    subtitle: "Docker",
    description: "Uso de contenedores con Docker.",
    date: "11-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Kubernetes",
    subtitle: "Orquestación",
    description: "Orquestación de contenedores con Kubernetes.",
    date: "12-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Microservices architecture",
    subtitle: "Arquitectura microservicios",
    description: "Diseño de arquitecturas de microservicios.",
    date: "13-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Serverless computing",
    subtitle: "Computación sin servidor",
    description: "Desarrollo con arquitectura serverless.",
    date: "14-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GraphQL",
    subtitle: "Query language",
    description: "Uso de GraphQL para APIs.",
    date: "15-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "gRPC",
    subtitle: "RPC framework",
    description: "Comunicación entre servicios con gRPC.",
    date: "18-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "WebSockets",
    subtitle: "Comunicación bidireccional",
    description: "Implementación de WebSockets.",
    date: "19-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Real-time applications",
    subtitle: "Apps en tiempo real",
    description: "Desarrollo de aplicaciones en tiempo real.",
    date: "20-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Message queues",
    subtitle: "Colas de mensajes",
    description: "Uso de message queues para desacoplamiento.",
    date: "21-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "RabbitMQ",
    subtitle: "Message broker",
    description: "Implementación de RabbitMQ.",
    date: "22-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Redis",
    subtitle: "In-memory database",
    description: "Uso de Redis para caché y más.",
    date: "25-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "MongoDB",
    subtitle: "NoSQL database",
    description: "Trabajo con MongoDB.",
    date: "26-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "PostgreSQL advanced",
    subtitle: "Base de datos relacional",
    description: "Características avanzadas de PostgreSQL.",
    date: "27-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Database optimization",
    subtitle: "Optimización BD",
    description: "Técnicas de optimización de bases de datos.",
    date: "28-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Database scaling",
    subtitle: "Escalabilidad BD",
    description: "Estrategias de escalado de bases de datos.",
    date: "29-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Sharding",
    subtitle: "Particionamiento horizontal",
    description: "Implementación de sharding en bases de datos.",
    date: "01-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Replication",
    subtitle: "Replicación de datos",
    description: "Configuración de replicación de bases de datos.",
    date: "02-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Backup strategies",
    subtitle: "Estrategias de backup",
    description: "Implementación de backups automáticos.",
    date: "03-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Disaster recovery",
    subtitle: "Recuperación desastres",
    description: "Planes de recuperación ante desastres.",
    date: "04-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "High availability",
    subtitle: "Alta disponibilidad",
    description: "Diseño de sistemas de alta disponibilidad.",
    date: "05-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Load balancing",
    subtitle: "Balanceo de carga",
    description: "Implementación de balanceadores de carga.",
    date: "08-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Caching strategies",
    subtitle: "Estrategias de caché",
    description: "Diferentes niveles y estrategias de caché.",
    date: "09-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "CDN usage",
    subtitle: "Content Delivery Network",
    description: "Uso de CDN para mejorar rendimiento.",
    date: "10-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Performance optimization",
    subtitle: "Optimización rendimiento",
    description: "Técnicas de optimización de rendimiento web.",
    date: "11-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Profiling tools",
    subtitle: "Herramientas profiling",
    description: "Uso de herramientas de profiling.",
    date: "12-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Metrics and KPIs",
    subtitle: "Métricas e indicadores",
    description: "Definición de métricas y KPIs importantes.",
    date: "15-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SLA y SLO",
    subtitle: "Service Level Agreements",
    description: "Definición de SLA y SLO en servicios.",
    date: "16-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Incident management",
    subtitle: "Gestión de incidentes",
    description: "Procesos de gestión de incidentes.",
    date: "17-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Postmortems",
    subtitle: "Análisis post-incidente",
    description: "Cómo realizar postmortems efectivos.",
    date: "18-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "On-call rotation",
    subtitle: "Guardias",
    description: "Organización de guardias de soporte.",
    date: "19-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Runbooks",
    subtitle: "Documentación operacional",
    description: "Creación de runbooks para operaciones.",
    date: "22-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Automation",
    subtitle: "Automatización",
    description: "Automatización de tareas operacionales.",
    date: "23-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Infrastructure as Code",
    subtitle: "IaC",
    description: "Gestión de infraestructura como código.",
    date: "24-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Terraform",
    subtitle: "Provisionamiento",
    description: "Uso de Terraform para provisionar infraestructura.",
    date: "25-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ansible",
    subtitle: "Configuration management",
    description: "Gestión de configuración con Ansible.",
    date: "26-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CI/CD pipelines",
    subtitle: "Integración continua",
    description: "Diseño de pipelines CI/CD efectivos.",
    date: "29-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Jenkins",
    subtitle: "Automation server",
    description: "Uso de Jenkins para CI/CD.",
    date: "30-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GitLab CI",
    subtitle: "CI/CD integrado",
    description: "Implementación de CI/CD con GitLab.",
    date: "01-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GitHub Actions advanced",
    subtitle: "Workflows complejos",
    description: "Workflows avanzados con GitHub Actions.",
    date: "02-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Feature flags",
    subtitle: "Feature toggles",
    description: "Implementación de feature flags.",
    date: "03-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Blue-green deployment",
    subtitle: "Estrategia despliegue",
    description: "Implementación de despliegues blue-green.",
    date: "06-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Canary releases",
    subtitle: "Despliegues canary",
    description: "Estrategia de despliegues canary.",
    date: "07-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Rolling deployments",
    subtitle: "Despliegues progresivos",
    description: "Implementación de rolling deployments.",
    date: "08-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Rollback strategies",
    subtitle: "Estrategias rollback",
    description: "Planificación de rollbacks automáticos.",
    date: "09-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Security best practices",
    subtitle: "Mejores prácticas seguridad",
    description: "Prácticas de seguridad en desarrollo.",
    date: "10-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "OWASP Top 10",
    subtitle: "Vulnerabilidades comunes",
    description: "Las 10 vulnerabilidades más comunes.",
    date: "13-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SQL injection prevention",
    subtitle: "Prevención inyección SQL",
    description: "Técnicas para prevenir inyección SQL.",
    date: "14-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "XSS prevention",
    subtitle: "Prevención Cross-Site Scripting",
    description: "Protección contra ataques XSS.",
    date: "15-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "CSRF protection",
    subtitle: "Protección CSRF",
    description: "Implementación de protección CSRF.",
    date: "16-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Authentication mechanisms",
    subtitle: "Mecanismos autenticación",
    description: "Diferentes mecanismos de autenticación.",
    date: "17-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "OAuth 2.0",
    subtitle: "Protocolo autorización",
    description: "Implementación de OAuth 2.0.",
    date: "20-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JWT tokens",
    subtitle: "JSON Web Tokens",
    description: "Uso de JWT para autenticación.",
    date: "21-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Session management",
    subtitle: "Gestión de sesiones",
    description: "Manejo seguro de sesiones de usuario.",
    date: "22-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Password hashing",
    subtitle: "Hash de contraseñas",
    description: "Almacenamiento seguro de contraseñas.",
    date: "23-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Two-factor authentication",
    subtitle: "Autenticación dos factores",
    description: "Implementación de 2FA.",
    date: "24-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Encryption",
    subtitle: "Cifrado de datos",
    description: "Técnicas de cifrado de datos.",
    date: "27-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "HTTPS y TLS",
    subtitle: "Comunicación segura",
    description: "Configuración de HTTPS y certificados TLS.",
    date: "28-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Security headers",
    subtitle: "Cabeceras de seguridad",
    description: "Configuración de security headers HTTP.",
    date: "29-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Content Security Policy",
    subtitle: "CSP",
    description: "Implementación de Content Security Policy.",
    date: "30-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Rate limiting",
    subtitle: "Limitación de peticiones",
    description: "Implementación de rate limiting en APIs.",
    date: "31-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "API security",
    subtitle: "Seguridad en APIs",
    description: "Mejores prácticas de seguridad para APIs.",
    date: "03-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API versioning",
    subtitle: "Versionado de APIs",
    description: "Estrategias de versionado de APIs.",
    date: "04-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "API documentation standards",
    subtitle: "Estándares documentación",
    description: "Estándares para documentar APIs.",
    date: "05-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API testing",
    subtitle: "Testing de APIs",
    description: "Herramientas y técnicas para testear APIs.",
    date: "06-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Postman advanced",
    subtitle: "Testing API avanzado",
    description: "Uso avanzado de Postman para testing.",
    date: "07-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API mocking",
    subtitle: "Mock de APIs",
    description: "Creación de mocks para desarrollo y testing.",
    date: "10-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Contract testing",
    subtitle: "Testing de contratos",
    description: "Implementación de contract testing.",
    date: "11-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Load testing",
    subtitle: "Pruebas de carga",
    description: "Herramientas para pruebas de carga.",
    date: "12-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Stress testing",
    subtitle: "Pruebas de estrés",
    description: "Identificación de límites del sistema.",
    date: "13-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Penetration testing",
    subtitle: "Pruebas de penetración",
    description: "Introducción a pen testing.",
    date: "14-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Security audits",
    subtitle: "Auditorías de seguridad",
    description: "Realización de auditorías de seguridad.",
    date: "17-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Compliance standards",
    subtitle: "Estándares de cumplimiento",
    description: "Comprensión de estándares como ISO 27001.",
    date: "18-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Data protection",
    subtitle: "Protección de datos",
    description: "Cumplimiento de normativas de protección de datos.",
    date: "19-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Privacy by design",
    subtitle: "Privacidad por diseño",
    description: "Principios de privacy by design.",
    date: "20-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ethical hacking",
    subtitle: "Hacking ético",
    description: "Fundamentos de hacking ético.",
    date: "21-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Bug bounty programs",
    subtitle: "Programas recompensas",
    description: "Participación en programas de bug bounty.",
    date: "24-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Vulnerability disclosure",
    subtitle: "Divulgación vulnerabilidades",
    description: "Proceso de divulgación responsable.",
    date: "25-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Secure coding practices",
    subtitle: "Código seguro",
    description: "Prácticas de codificación segura.",
    date: "26-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Code signing",
    subtitle: "Firma de código",
    description: "Importancia y proceso de firma de código.",
    date: "27-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Supply chain security",
    subtitle: "Seguridad cadena suministro",
    description: "Seguridad en dependencias y bibliotecas.",
    date: "28-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Dependency scanning",
    subtitle: "Escaneo dependencias",
    description: "Herramientas para escanear vulnerabilidades.",
    date: "01-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Static code analysis",
    subtitle: "Análisis estático",
    description: "Herramientas de análisis estático de código.",
    date: "02-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Dynamic code analysis",
    subtitle: "Análisis dinámico",
    description: "Técnicas de análisis dinámico de código.",
    date: "03-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Threat modeling",
    subtitle: "Modelado de amenazas",
    description: "Identificación y mitigación de amenazas.",
    date: "04-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Risk assessment",
    subtitle: "Evaluación de riesgos",
    description: "Metodologías de evaluación de riesgos.",
    date: "05-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Security awareness",
    subtitle: "Concienciación seguridad",
    description: "Importancia de la concienciación en seguridad.",
    date: "08-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Phishing awareness",
    subtitle: "Prevención phishing",
    description: "Identificación y prevención de phishing.",
    date: "09-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Social engineering",
    subtitle: "Ingeniería social",
    description: "Comprensión de ataques de ingeniería social.",
    date: "10-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Incident response plan",
    subtitle: "Plan respuesta incidentes",
    description: "Creación de plan de respuesta a incidentes.",
    date: "11-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Business continuity",
    subtitle: "Continuidad del negocio",
    description: "Planificación de continuidad del negocio.",
    date: "12-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Disaster recovery drills",
    subtitle: "Simulacros recuperación",
    description: "Realización de simulacros de recuperación.",
    date: "15-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Crisis communication",
    subtitle: "Comunicación crisis",
    description: "Estrategias de comunicación en crisis.",
    date: "16-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Stakeholder management",
    subtitle: "Gestión stakeholders",
    description: "Manejo de relaciones con stakeholders.",
    date: "17-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Project management basics",
    subtitle: "Fundamentos gestión proyectos",
    description: "Principios básicos de gestión de proyectos.",
    date: "18-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Agile at scale",
    subtitle: "Agile escalado",
    description: "Frameworks ágiles para grandes organizaciones.",
    date: "19-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SAFe framework",
    subtitle: "Scaled Agile Framework",
    description: "Introducción al framework SAFe.",
    date: "22-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LeSS framework",
    subtitle: "Large Scale Scrum",
    description: "Aplicación de Scrum a gran escala.",
    date: "23-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Nexus framework",
    subtitle: "Scrum escalado",
    description: "Framework Nexus para equipos Scrum.",
    date: "24-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Product ownership",
    subtitle: "Rol Product Owner",
    description: "Responsabilidades del Product Owner.",
    date: "26-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Product roadmap",
    subtitle: "Hoja de ruta producto",
    description: "Creación de roadmaps de producto.",
    date: "29-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Feature prioritization",
    subtitle: "Priorización features",
    description: "Técnicas de priorización de características.",
    date: "30-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "User research",
    subtitle: "Investigación usuarios",
    description: "Métodos de investigación de usuarios.",
    date: "31-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "User personas",
    subtitle: "Personas de usuario",
    description: "Creación de personas efectivas.",
    date: "02-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Customer journey mapping",
    subtitle: "Mapeo viaje cliente",
    description: "Técnicas de customer journey mapping.",
    date: "05-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "UX design basics",
    subtitle: "Fundamentos UX",
    description: "Principios básicos de diseño UX.",
    date: "06-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "UI design principles",
    subtitle: "Principios diseño UI",
    description: "Principios fundamentales de diseño de interfaces.",
    date: "07-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Design systems",
    subtitle: "Sistemas de diseño",
    description: "Creación y mantenimiento de design systems.",
    date: "08-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Wireframing",
    subtitle: "Prototipado básico",
    description: "Técnicas de wireframing para interfaces.",
    date: "09-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Prototyping",
    subtitle: "Creación prototipos",
    description: "Herramientas y técnicas de prototipado.",
    date: "12-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Usability testing",
    subtitle: "Pruebas usabilidad",
    description: "Realización de pruebas de usabilidad.",
    date: "13-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "A/B testing design",
    subtitle: "Testing diseño",
    description: "Pruebas A/B para decisiones de diseño.",
    date: "14-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Conversion optimization",
    subtitle: "Optimización conversión",
    description: "Técnicas de optimización de conversión.",
    date: "15-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Growth hacking",
    subtitle: "Crecimiento rápido",
    description: "Estrategias de growth hacking.",
    date: "16-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Viral loops",
    subtitle: "Crecimiento viral",
    description: "Diseño de mecanismos de crecimiento viral.",
    date: "19-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retention strategies",
    subtitle: "Estrategias retención",
    description: "Técnicas para retener usuarios.",
    date: "20-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Churn analysis",
    subtitle: "Análisis abandono",
    description: "Análisis y reducción de churn.",
    date: "21-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Customer feedback loops",
    subtitle: "Feedback clientes",
    description: "Establecimiento de ciclos de feedback.",
    date: "22-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Net Promoter Score",
    subtitle: "NPS",
    description: "Medición y mejora del NPS.",
    date: "23-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Customer satisfaction",
    subtitle: "Satisfacción cliente",
    description: "Medición de satisfacción del cliente.",
    date: "26-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Support systems",
    subtitle: "Sistemas de soporte",
    description: "Implementación de sistemas de soporte.",
    date: "27-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Chatbots",
    subtitle: "Asistentes automáticos",
    description: "Desarrollo de chatbots para soporte.",
    date: "28-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI and Machine Learning intro",
    subtitle: "IA y ML",
    description: "Introducción a IA y Machine Learning.",
    date: "29-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "ML algorithms",
    subtitle: "Algoritmos ML",
    description: "Algoritmos básicos de Machine Learning.",
    date: "30-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Neural networks",
    subtitle: "Redes neuronales",
    description: "Fundamentos de redes neuronales.",
    date: "02-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Deep learning",
    subtitle: "Aprendizaje profundo",
    description: "Introducción al deep learning.",
    date: "03-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Natural Language Processing",
    subtitle: "Procesamiento lenguaje",
    description: "Fundamentos de NLP.",
    date: "04-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Computer Vision",
    subtitle: "Visión por computador",
    description: "Introducción a Computer Vision.",
    date: "05-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI ethics",
    subtitle: "Ética en IA",
    description: "Consideraciones éticas en IA.",
    date: "06-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Bias in AI",
    subtitle: "Sesgos en IA",
    description: "Identificación y mitigación de sesgos.",
    date: "09-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI explainability",
    subtitle: "IA explicable",
    description: "Importancia de la explicabilidad en IA.",
    date: "10-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AI governance",
    subtitle: "Gobernanza IA",
    description: "Frameworks de gobernanza para IA.",
    date: "11-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Blockchain basics",
    subtitle: "Fundamentos blockchain",
    description: "Introducción a tecnología blockchain.",
    date: "12-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Smart contracts",
    subtitle: "Contratos inteligentes",
    description: "Desarrollo de smart contracts.",
    date: "13-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Web3 introduction",
    subtitle: "Web descentralizada",
    description: "Fundamentos de Web3.",
    date: "16-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Emerging technologies",
    subtitle: "Tecnologías emergentes",
    description: "Panorama de tecnologías emergentes.",
    date: "17-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Future of development",
    subtitle: "Futuro del desarrollo",
    description: "Tendencias futuras en desarrollo de software.",
    date: "18-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Career planning",
    subtitle: "Planificación carrera",
    description: "Estrategias de planificación de carrera.",
    date: "19-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Lifelong learning",
    subtitle: "Aprendizaje permanente",
    description: "Importancia del aprendizaje continuo.",
    date: "20-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  }
  ,{
    title: "Inicio curso DAM",
    subtitle: "Presentación del ciclo",
    description: "Comienzo del primer curso de Desarrollo de Aplicaciones Multiplataforma.",
    date: "09-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Instalación entorno",
    subtitle: "Configuración inicial",
    description: "Instalación de herramientas necesarias para el desarrollo.",
    date: "10-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Introducción Java",
    subtitle: "Sintaxis básica",
    description: "Primeros pasos con el lenguaje Java y su sintaxis.",
    date: "11-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Variables y tipos",
    subtitle: "Tipos de datos",
    description: "Estudio de variables primitivas y tipos de referencia en Java.",
    date: "12-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Operadores Java",
    subtitle: "Operadores lógicos",
    description: "Uso de operadores aritméticos, lógicos y relacionales.",
    date: "13-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Estructuras condicionales",
    subtitle: "If-else y switch",
    description: "Implementación de estructuras de decisión en programas.",
    date: "16-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Bucles en Java",
    subtitle: "For, while, do-while",
    description: "Uso de estructuras iterativas para repetir código.",
    date: "17-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Programación",
    subtitle: "Java básico",
    description: "Desarrollo del primer programa en Java utilizando estructuras básicas.",
    date: "18-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Arrays en Java",
    subtitle: "Colecciones básicas",
    description: "Declaración, inicialización y uso de arrays unidimensionales.",
    date: "19-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Arrays multidimensionales",
    subtitle: "Matrices",
    description: "Trabajo con arrays de dos o más dimensiones.",
    date: "20-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Métodos en Java",
    subtitle: "Funciones",
    description: "Creación y uso de métodos para modularizar código.",
    date: "23-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Sobrecarga de métodos",
    subtitle: "Polimorfismo básico",
    description: "Definición de múltiples métodos con el mismo nombre.",
    date: "24-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entornos Desarrollo",
    subtitle: "Uso de IDEs",
    description: "Aprendizaje del uso de IntelliJ y Visual Studio Code.",
    date: "25-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Depuración de código",
    subtitle: "Debugging",
    description: "Técnicas de depuración y detección de errores.",
    date: "26-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Programación orientada a objetos",
    subtitle: "POO introducción",
    description: "Conceptos básicos de la programación orientada a objetos.",
    date: "27-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Clases y objetos",
    subtitle: "Instancias",
    description: "Definición de clases y creación de objetos en Java.",
    date: "30-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Constructores",
    subtitle: "Inicialización de objetos",
    description: "Uso de constructores para inicializar objetos.",
    date: "01-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Práctica Bases Datos",
    subtitle: "Modelo relacional",
    description: "Diseño de una base de datos relacional y normalización.",
    date: "02-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Encapsulación",
    subtitle: "Modificadores de acceso",
    description: "Uso de public, private y protected en Java.",
    date: "03-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Getters y Setters",
    subtitle: "Acceso controlado",
    description: "Implementación de métodos de acceso a atributos privados.",
    date: "04-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Herencia en Java",
    subtitle: "Relaciones entre clases",
    description: "Uso de herencia para reutilizar código.",
    date: "07-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Polimorfismo",
    subtitle: "Override y overload",
    description: "Implementación de polimorfismo en Java.",
    date: "08-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entrega UML",
    subtitle: "Diagramas",
    description: "Entrega de diagramas de clases y casos de uso.",
    date: "09-10-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Clases abstractas",
    subtitle: "Abstracción",
    description: "Definición y uso de clases abstractas.",
    date: "10-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Interfaces en Java",
    subtitle: "Contratos de métodos",
    description: "Implementación de interfaces para definir comportamientos.",
    date: "11-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Collections Framework",
    subtitle: "List, Set, Map",
    description: "Uso de colecciones en Java para almacenar datos.",
    date: "14-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "ArrayList y LinkedList",
    subtitle: "Listas dinámicas",
    description: "Diferencias y uso de ArrayList y LinkedList.",
    date: "15-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "HashMap y TreeMap",
    subtitle: "Mapas clave-valor",
    description: "Almacenamiento de datos en estructuras de mapas.",
    date: "16-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "HashSet y TreeSet",
    subtitle: "Conjuntos únicos",
    description: "Uso de sets para almacenar elementos sin duplicados.",
    date: "17-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Programación",
    subtitle: "Evaluación teórica",
    description: "Examen sobre variables, condicionales y bucles.",
    date: "18-10-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Manejo de excepciones",
    subtitle: "Try-catch-finally",
    description: "Gestión de errores en tiempo de ejecución.",
    date: "21-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Excepciones personalizadas",
    subtitle: "Custom exceptions",
    description: "Creación de excepciones propias para casos específicos.",
    date: "22-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entrada y salida",
    subtitle: "I/O en Java",
    description: "Lectura y escritura de datos desde consola.",
    date: "23-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Archivos de texto",
    subtitle: "File handling",
    description: "Manipulación de archivos de texto en Java.",
    date: "24-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Serialización",
    subtitle: "Objetos persistentes",
    description: "Convertir objetos en flujos de bytes para almacenamiento.",
    date: "25-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Marcas",
    subtitle: "HTML y CSS",
    description: "Creación de una página web estática con HTML5 y CSS3.",
    date: "28-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Estructura HTML",
    subtitle: "Etiquetas básicas",
    description: "Uso de etiquetas HTML para estructurar contenido.",
    date: "29-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Formularios HTML",
    subtitle: "Inputs y validación",
    description: "Creación de formularios interactivos en HTML.",
    date: "30-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CSS básico",
    subtitle: "Selectores y propiedades",
    description: "Aplicación de estilos básicos con CSS.",
    date: "31-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Modelo de caja CSS",
    subtitle: "Box model",
    description: "Entender margin, border, padding y content.",
    date: "04-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Introducción SQL",
    subtitle: "Consultas básicas",
    description: "Primeras consultas SELECT, INSERT y UPDATE.",
    date: "05-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cláusula WHERE",
    subtitle: "Filtrado de datos",
    description: "Uso de WHERE para filtrar resultados en consultas.",
    date: "06-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JOIN en SQL",
    subtitle: "Relaciones entre tablas",
    description: "Combinación de datos de múltiples tablas.",
    date: "07-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Funciones agregadas",
    subtitle: "COUNT, SUM, AVG",
    description: "Uso de funciones para cálculos en SQL.",
    date: "08-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GROUP BY y HAVING",
    subtitle: "Agrupación de datos",
    description: "Agrupar resultados y aplicar condiciones a grupos.",
    date: "11-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Trabajo Grupo",
    subtitle: "Aplicación de consola",
    description: "Desarrollo colaborativo de una aplicación en Java.",
    date: "12-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Subconsultas SQL",
    subtitle: "Queries anidadas",
    description: "Uso de subconsultas dentro de otras consultas.",
    date: "13-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Índices en bases de datos",
    subtitle: "Optimización",
    description: "Creación de índices para mejorar rendimiento.",
    date: "14-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Transacciones SQL",
    subtitle: "ACID properties",
    description: "Uso de transacciones para garantizar integridad de datos.",
    date: "15-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Vistas en SQL",
    subtitle: "Consultas guardadas",
    description: "Creación y uso de vistas para simplificar consultas.",
    date: "18-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Procedimientos almacenados",
    subtitle: "Stored procedures",
    description: "Creación de procedimientos reutilizables en la base de datos.",
    date: "19-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Control Versiones",
    subtitle: "Git y GitHub",
    description: "Uso de repositorios, commits y ramas.",
    date: "20-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Ramas en Git",
    subtitle: "Branching",
    description: "Creación y fusión de ramas en repositorios.",
    date: "21-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Merge y conflictos",
    subtitle: "Resolución de conflictos",
    description: "Manejo de conflictos al fusionar ramas.",
    date: "22-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Pull requests",
    subtitle: "Revisión de código",
    description: "Uso de pull requests para integrar cambios.",
    date: "25-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GitHub Actions",
    subtitle: "CI/CD básico",
    description: "Automatización de pruebas y despliegues.",
    date: "26-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Gitflow workflow",
    subtitle: "Flujo de trabajo",
    description: "Implementación de estrategias de branching.",
    date: "27-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tags y releases",
    subtitle: "Versiones",
    description: "Creación de versiones estables del proyecto.",
    date: "28-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Bases Datos",
    subtitle: "SQL",
    description: "Prueba práctica de consultas y diseño de tablas.",
    date: "29-11-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Flexbox CSS",
    subtitle: "Layout flexible",
    description: "Diseño de layouts responsive con Flexbox.",
    date: "02-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Grid CSS",
    subtitle: "Layout en cuadrícula",
    description: "Uso de CSS Grid para layouts complejos.",
    date: "03-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Media queries",
    subtitle: "Diseño responsive",
    description: "Adaptación de estilos según tamaño de pantalla.",
    date: "04-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Bootstrap framework",
    subtitle: "CSS framework",
    description: "Uso de Bootstrap para desarrollo rápido.",
    date: "05-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JavaScript introducción",
    subtitle: "Sintaxis básica",
    description: "Primeros pasos con JavaScript en el navegador.",
    date: "06-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "DOM manipulation",
    subtitle: "Interacción con HTML",
    description: "Manipulación del DOM con JavaScript.",
    date: "09-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Proyecto Web",
    subtitle: "Web responsive",
    description: "Adaptación de la web a dispositivos móviles.",
    date: "10-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Eventos JavaScript",
    subtitle: "Event listeners",
    description: "Manejo de eventos del usuario en páginas web.",
    date: "11-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Promesas JavaScript",
    subtitle: "Asincronía",
    description: "Uso de promesas para operaciones asíncronas.",
    date: "12-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Async/Await",
    subtitle: "Sintaxis moderna",
    description: "Simplificación de código asíncrono.",
    date: "13-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Fetch API",
    subtitle: "Peticiones HTTP",
    description: "Realizar peticiones a APIs externas.",
    date: "16-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JSON en JavaScript",
    subtitle: "Formato de datos",
    description: "Trabajo con objetos JSON en JavaScript.",
    date: "17-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Notas Evaluación",
    subtitle: "Resultados",
    description: "Publicación de notas de la primera evaluación.",
    date: "18-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LocalStorage",
    subtitle: "Almacenamiento local",
    description: "Guardar datos en el navegador del usuario.",
    date: "19-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SessionStorage",
    subtitle: "Almacenamiento temporal",
    description: "Uso de almacenamiento de sesión en navegadores.",
    date: "20-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cookies JavaScript",
    subtitle: "Datos persistentes",
    description: "Creación y gestión de cookies.",
    date: "23-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Vacaciones Navidad",
    subtitle: "Descanso",
    description: "Periodo de vacaciones navideñas.",
    date: "24-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Año Nuevo",
    subtitle: "Celebración",
    description: "Inicio del nuevo año.",
    date: "01-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Segunda Evaluación",
    subtitle: "Nuevos contenidos",
    description: "Comienzo de nuevos temas y módulos.",
    date: "08-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "TypeScript introducción",
    subtitle: "JavaScript tipado",
    description: "Primeros pasos con TypeScript.",
    date: "09-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tipos en TypeScript",
    subtitle: "Type system",
    description: "Sistema de tipos estático en TypeScript.",
    date: "10-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Interfaces TypeScript",
    subtitle: "Contratos de objetos",
    description: "Definición de estructuras de datos con interfaces.",
    date: "13-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Generics TypeScript",
    subtitle: "Tipos genéricos",
    description: "Uso de generics para código reutilizable.",
    date: "14-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Introducción Android",
    subtitle: "Apps móviles",
    description: "Primer contacto con Android Studio.",
    date: "15-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "XML en Android",
    subtitle: "Diseño de layouts",
    description: "Creación de interfaces con XML.",
    date: "16-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Componentes Android",
    subtitle: "Views y ViewGroups",
    description: "Uso de componentes básicos de UI.",
    date: "17-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ConstraintLayout",
    subtitle: "Layout avanzado",
    description: "Diseño de interfaces con ConstraintLayout.",
    date: "20-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "RecyclerView",
    subtitle: "Listas eficientes",
    description: "Implementación de listas optimizadas en Android.",
    date: "21-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Intents Android",
    subtitle: "Navegación entre Activities",
    description: "Uso de Intents para navegación.",
    date: "22-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Fragments Android",
    subtitle: "UI modular",
    description: "Creación de interfaces modulares con Fragments.",
    date: "23-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SharedPreferences",
    subtitle: "Almacenamiento local",
    description: "Guardar preferencias del usuario en Android.",
    date: "24-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Práctica Android",
    subtitle: "Activities",
    description: "Creación de una app con varias pantallas.",
    date: "27-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SQLite en Android",
    subtitle: "Base de datos local",
    description: "Uso de SQLite para almacenamiento persistente.",
    date: "28-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Room Database",
    subtitle: "ORM Android",
    description: "Uso de Room para acceso a base de datos.",
    date: "29-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "MVVM Architecture",
    subtitle: "Patrón arquitectónico",
    description: "Implementación del patrón MVVM en Android.",
    date: "30-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LiveData y ViewModel",
    subtitle: "Arquitectura Android",
    description: "Gestión de datos con LiveData y ViewModel.",
    date: "31-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Coroutines Kotlin",
    subtitle: "Programación asíncrona",
    description: "Uso de coroutines para tareas en background.",
    date: "03-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retrofit Android",
    subtitle: "Cliente HTTP",
    description: "Consumo de APIs REST con Retrofit.",
    date: "04-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Marcas",
    subtitle: "XML",
    description: "Examen sobre XML, DTD y XSD.",
    date: "05-02-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Glide y Picasso",
    subtitle: "Carga de imágenes",
    description: "Uso de librerías para cargar imágenes en Android.",
    date: "06-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Material Design",
    subtitle: "Diseño Android",
    description: "Implementación de componentes Material Design.",
    date: "07-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Navigation Component",
    subtitle: "Navegación Android",
    description: "Uso del Navigation Component para navegación.",
    date: "10-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "WorkManager",
    subtitle: "Tareas en background",
    description: "Programación de tareas diferidas en Android.",
    date: "11-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Notifications Android",
    subtitle: "Notificaciones push",
    description: "Implementación de notificaciones en Android.",
    date: "12-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firebase introducción",
    subtitle: "Backend as a service",
    description: "Configuración inicial de Firebase en Android.",
    date: "13-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Proyecto Bases Datos",
    subtitle: "CRUD",
    description: "Implementación de operaciones CRUD completas.",
    date: "14-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Firebase Authentication",
    subtitle: "Autenticación usuarios",
    description: "Implementación de login con Firebase.",
    date: "17-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firestore Database",
    subtitle: "Base de datos NoSQL",
    description: "Uso de Firestore para almacenar datos.",
    date: "18-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Firebase Storage",
    subtitle: "Almacenamiento de archivos",
    description: "Subida y descarga de archivos con Firebase Storage.",
    date: "19-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firebase Cloud Messaging",
    subtitle: "Notificaciones push",
    description: "Envío de notificaciones push con FCM.",
    date: "20-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Testing unitario",
    subtitle: "JUnit",
    description: "Creación de tests unitarios con JUnit.",
    date: "21-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Trabajo Acceso Datos",
    subtitle: "Ficheros",
    description: "Lectura y escritura de ficheros en Java.",
    date: "24-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Testing instrumentado",
    subtitle: "Espresso",
    description: "Tests de UI con Espresso en Android.",
    date: "25-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Mocking con Mockito",
    subtitle: "Tests con mocks",
    description: "Uso de Mockito para crear mocks en tests.",
    date: "26-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Code coverage",
    subtitle: "Cobertura de código",
    description: "Medición de cobertura de tests.",
    date: "27-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Continuous Integration",
    subtitle: "CI/CD pipelines",
    description: "Configuración de pipelines de integración continua.",
    date: "28-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Gradle build system",
    subtitle: "Automatización build",
    description: "Configuración avanzada de Gradle.",
    date: "03-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ProGuard y R8",
    subtitle: "Ofuscación de código",
    description: "Optimización y ofuscación de apps Android.",
    date: "04-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "App signing",
    subtitle: "Firma de aplicaciones",
    description: "Generación de keystore y firma de APK.",
    date: "05-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Play Store publishing",
    subtitle: "Publicación apps",
    description: "Pasos para publicar app en Google Play Store.",
    date: "06-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Examen Android",
    subtitle: "Evaluación práctica",
    description: "Desarrollo de una app funcional durante el examen.",
    date: "07-03-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "React Native introducción",
    subtitle: "Apps multiplataforma",
    description: "Primeros pasos con React Native.",
    date: "10-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Componentes React Native",
    subtitle: "View, Text, Image",
    description: "Uso de componentes básicos de React Native.",
    date: "11-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Estado y Props",
    subtitle: "Manejo de datos",
    description: "Gestión de estado y props en React Native.",
    date: "12-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Hooks React",
    subtitle: "useState y useEffect",
    description: "Uso de hooks en componentes funcionales.",
    date: "13-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "React Navigation",
    subtitle: "Navegación entre pantallas",
    description: "Implementación de navegación en React Native.",
    date: "14-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Final",
    subtitle: "Aplicación completa",
    description: "Inicio del proyecto integrador de todos los módulos.",
    date: "17-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "FlatList y SectionList",
    subtitle: "Listas optimizadas",
    description: "Renderizado eficiente de listas en React Native.",
    date: "18-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AsyncStorage",
    subtitle: "Almacenamiento local",
    description: "Guardar datos localmente en React Native.",
    date: "19-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Axios React Native",
    subtitle: "Cliente HTTP",
    description: "Consumo de APIs con Axios.",
    date: "20-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Context API",
    subtitle: "Estado global",
    description: "Manejo de estado global con Context.",
    date: "21-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Redux introducción",
    subtitle: "State management",
    description: "Gestión de estado con Redux.",
    date: "24-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Redux Toolkit",
    subtitle: "Redux moderno",
    description: "Uso de Redux Toolkit para simplificar Redux.",
    date: "25-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Styled Components",
    subtitle: "CSS en JS",
    description: "Estilizado de componentes con Styled Components.",
    date: "26-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Animaciones React Native",
    subtitle: "Animated API",
    description: "Creación de animaciones fluidas.",
    date: "27-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Gestos táctiles",
    subtitle: "PanResponder",
    description: "Manejo de gestos del usuario.",
    date: "28-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cámara y galería",
    subtitle: "Acceso multimedia",
    description: "Uso de cámara y acceso a galería de fotos.",
    date: "31-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Revisión Proyecto",
    subtitle: "Correcciones",
    description: "Mejoras y correcciones del proyecto final.",
    date: "02-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Geolocalización",
    subtitle: "GPS y mapas",
    description: "Uso de geolocalización en apps móviles.",
    date: "03-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Push Notifications",
    subtitle: "Notificaciones remotas",
    description: "Implementación de notificaciones push.",
    date: "04-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Deep linking",
    subtitle: "Enlaces profundos",
    description: "Navegación a pantallas específicas desde enlaces.",
    date: "07-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Biometría",
    subtitle: "Touch ID y Face ID",
    description: "Autenticación biométrica en apps.",
    date: "08-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Seguridad en apps",
    subtitle: "Best practices",
    description: "Prácticas de seguridad en desarrollo móvil.",
    date: "09-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Optimización rendimiento",
    subtitle: "Performance tuning",
    description: "Técnicas para mejorar rendimiento de apps.",
    date: "10-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Memory leaks",
    subtitle: "Gestión de memoria",
    description: "Detección y corrección de fugas de memoria.",
    date: "11-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Crashlytics",
    subtitle: "Monitoreo de errores",
    description: "Implementación de herramientas de monitoreo.",
    date: "14-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Analytics",
    subtitle: "Seguimiento de usuarios",
    description: "Implementación de analytics en apps.",
    date: "15-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "A/B Testing",
    subtitle: "Experimentación",
    description: "Pruebas A/B para optimizar experiencia.",
    date: "16-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "App Store Optimization",
    subtitle: "ASO",
    description: "Optimización para tiendas de aplicaciones.",
    date: "17-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Monetización apps",
    subtitle: "Modelos de negocio",
    description: "Estrategias de monetización de aplicaciones.",
    date: "18-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Entrega Final",
    subtitle: "Proyecto DAM",
    description: "Entrega definitiva del proyecto final.",
    date: "21-04-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "In-App Purchases",
    subtitle: "Compras integradas",
    description: "Implementación de compras dentro de la app.",
    date: "22-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Subscripciones",
    subtitle: "Modelo suscripción",
    description: "Implementación de sistema de suscripciones.",
    date: "23-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AdMob",
    subtitle: "Publicidad móvil",
    description: "Integración de anuncios con AdMob.",
    date: "24-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GDPR compliance",
    subtitle: "Protección datos",
    description: "Cumplimiento de regulaciones de privacidad.",
    date: "25-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Accesibilidad apps",
    subtitle: "Inclusión",
    description: "Diseño de apps accesibles para todos.",
    date: "28-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Internacionalización",
    subtitle: "i18n",
    description: "Soporte de múltiples idiomas en apps.",
    date: "29-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Localización",
    subtitle: "l10n",
    description: "Adaptación de apps a diferentes regiones.",
    date: "30-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Dark mode",
    subtitle: "Modo oscuro",
    description: "Implementación de tema oscuro en apps.",
    date: "02-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Adaptive layouts",
    subtitle: "Diseño adaptativo",
    description: "Interfaces que se adaptan a diferentes tamaños.",
    date: "05-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Presentación Proyecto",
    subtitle: "Defensa",
    description: "Exposición del proyecto delante del profesorado.",
    date: "06-05-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "WebView Android",
    subtitle: "Contenido web",
    description: "Integración de contenido web en apps nativas.",
    date: "07-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Hybrid apps",
    subtitle: "Apps híbridas",
    description: "Desarrollo de aplicaciones híbridas.",
    date: "08-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "PWA introducción",
    subtitle: "Progressive Web Apps",
    description: "Creación de Progressive Web Apps.",
    date: "09-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Service Workers",
    subtitle: "Funcionamiento offline",
    description: "Implementación de funcionalidad offline.",
    date: "12-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "App manifest",
    subtitle: "Configuración PWA",
    description: "Configuración de manifest para PWA.",
    date: "13-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cache strategies",
    subtitle: "Estrategias de caché",
    description: "Diferentes estrategias de caché en PWA.",
    date: "14-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Background sync",
    subtitle: "Sincronización background",
    description: "Sincronización de datos en segundo plano.",
    date: "15-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Web App Install",
    subtitle: "Instalación PWA",
    description: "Prompts de instalación de PWA.",
    date: "16-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Webpack configuración",
    subtitle: "Module bundler",
    description: "Configuración avanzada de Webpack.",
    date: "19-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Babel transpiler",
    subtitle: "JavaScript moderno",
    description: "Uso de Babel para compatibilidad.",
    date: "20-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ESLint y Prettier",
    subtitle: "Code quality",
    description: "Herramientas para mantener calidad de código.",
    date: "21-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Husky y hooks",
    subtitle: "Git hooks",
    description: "Automatización con hooks de Git.",
    date: "22-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Code review",
    subtitle: "Revisión de código",
    description: "Mejores prácticas para code review.",
    date: "23-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Pair programming",
    subtitle: "Programación en pareja",
    description: "Técnicas de pair programming.",
    date: "26-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Agile metodologías",
    subtitle: "Scrum y Kanban",
    description: "Introducción a metodologías ágiles.",
    date: "27-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Sprint planning",
    subtitle: "Planificación Scrum",
    description: "Cómo planificar sprints efectivamente.",
    date: "28-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Daily standups",
    subtitle: "Reuniones diarias",
    description: "Organización de daily standups.",
    date: "29-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retrospectivas",
    subtitle: "Mejora continua",
    description: "Cómo realizar retrospectivas efectivas.",
    date: "30-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "User stories",
    subtitle: "Historias de usuario",
    description: "Redacción de user stories efectivas.",
    date: "02-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Estimation técnicas",
    subtitle: "Planning poker",
    description: "Técnicas de estimación en equipos.",
    date: "03-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Velocity tracking",
    subtitle: "Seguimiento velocidad",
    description: "Medición de velocidad del equipo.",
    date: "04-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Burndown charts",
    subtitle: "Gráficos de progreso",
    description: "Uso de burndown charts en Scrum.",
    date: "05-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Technical debt",
    subtitle: "Deuda técnica",
    description: "Gestión de deuda técnica en proyectos.",
    date: "06-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Refactoring",
    subtitle: "Mejora de código",
    description: "Técnicas de refactoring de código.",
    date: "09-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Design patterns",
    subtitle: "Patrones de diseño",
    description: "Patrones de diseño comunes en desarrollo.",
    date: "10-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SOLID principles",
    subtitle: "Principios SOLID",
    description: "Aplicación de principios SOLID en código.",
    date: "11-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Clean code",
    subtitle: "Código limpio",
    description: "Prácticas para escribir código limpio.",
    date: "12-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Documentation",
    subtitle: "Documentación técnica",
    description: "Cómo documentar proyectos efectivamente.",
    date: "13-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API documentation",
    subtitle: "Swagger y OpenAPI",
    description: "Documentación de APIs con herramientas.",
    date: "16-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "README best practices",
    subtitle: "Archivos README",
    description: "Cómo escribir buenos archivos README.",
    date: "17-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Logging y monitoring",
    subtitle: "Observabilidad",
    description: "Implementación de logging y monitoring.",
    date: "18-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Error handling",
    subtitle: "Manejo de errores",
    description: "Estrategias de manejo de errores.",
    date: "19-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Fin Curso",
    subtitle: "DAM 1º",
    description: "Finalización del curso académico.",
    date: "20-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ceremonia graduación",
    subtitle: "Entrega diplomas",
    description: "Ceremonia de graduación del curso.",
    date: "23-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Portfolio development",
    subtitle: "Portafolio profesional",
    description: "Creación de portafolio de proyectos.",
    date: "24-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CV técnico",
    subtitle: "Curriculum vitae",
    description: "Elaboración de CV técnico para desarrolladores.",
    date: "25-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LinkedIn optimization",
    subtitle: "Perfil profesional",
    description: "Optimización de perfil de LinkedIn.",
    date: "26-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GitHub profile",
    subtitle: "Perfil GitHub",
    description: "Mejora de perfil de GitHub para empleabilidad.",
    date: "27-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Technical interviews",
    subtitle: "Entrevistas técnicas",
    description: "Preparación para entrevistas técnicas.",
    date: "30-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Coding challenges",
    subtitle: "Desafíos de código",
    description: "Práctica con desafíos de programación.",
    date: "01-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Algorithm practice",
    subtitle: "Algoritmos",
    description: "Práctica de algoritmos comunes.",
    date: "02-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Data structures review",
    subtitle: "Estructuras de datos",
    description: "Repaso de estructuras de datos fundamentales.",
    date: "03-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "System design",
    subtitle: "Diseño de sistemas",
    description: "Introducción al diseño de sistemas escalables.",
    date: "04-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Behavioral interviews",
    subtitle: "Entrevistas conductuales",
    description: "Preparación para preguntas conductuales.",
    date: "07-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Networking events",
    subtitle: "Eventos de networking",
    description: "Asistencia a eventos profesionales.",
    date: "08-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tech meetups",
    subtitle: "Encuentros tecnológicos",
    description: "Participación en meetups locales.",
    date: "09-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Open source contributions",
    subtitle: "Contribuciones OSS",
    description: "Cómo contribuir a proyectos open source.",
    date: "10-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Hackathons",
    subtitle: "Maratones de programación",
    description: "Participación en hackathons.",
    date: "11-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Side projects",
    subtitle: "Proyectos personales",
    description: "Desarrollo de proyectos personales.",
    date: "14-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Blog técnico",
    subtitle: "Escritura técnica",
    description: "Inicio de blog técnico personal.",
    date: "15-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tech talks",
    subtitle: "Charlas técnicas",
    description: "Preparación de charlas técnicas.",
    date: "16-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Mentorship",
    subtitle: "Mentoría",
    description: "Programas de mentoría para principiantes.",
    date: "17-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Community building",
    subtitle: "Construcción comunidad",
    description: "Participación en comunidades tech.",
    date: "18-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Continuous learning",
    subtitle: "Aprendizaje continuo",
    description: "Estrategias para seguir aprendiendo.",
    date: "21-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Online courses",
    subtitle: "Cursos online",
    description: "Plataformas de aprendizaje recomendadas.",
    date: "22-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tech podcasts",
    subtitle: "Podcasts tecnológicos",
    description: "Podcasts recomendados para desarrolladores.",
    date: "23-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tech books",
    subtitle: "Libros técnicos",
    description: "Libros imprescindibles para desarrolladores.",
    date: "24-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Certifications",
    subtitle: "Certificaciones",
    description: "Certificaciones relevantes para la carrera.",
    date: "25-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Specializations",
    subtitle: "Especializaciones",
    description: "Áreas de especialización en desarrollo.",
    date: "28-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Backend development",
    subtitle: "Desarrollo backend",
    description: "Profundización en desarrollo backend.",
    date: "29-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Frontend development",
    subtitle: "Desarrollo frontend",
    description: "Especialización en desarrollo frontend.",
    date: "30-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Full stack development",
    subtitle: "Desarrollo full stack",
    description: "Camino del desarrollador full stack.",
    date: "31-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Mobile development",
    subtitle: "Desarrollo móvil",
    description: "Especialización en desarrollo móvil.",
    date: "01-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "DevOps engineering",
    subtitle: "Ingeniería DevOps",
    description: "Introducción a la ingeniería DevOps.",
    date: "04-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cloud computing",
    subtitle: "Computación en nube",
    description: "Fundamentos de cloud computing.",
    date: "05-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AWS introducción",
    subtitle: "Amazon Web Services",
    description: "Primeros pasos con AWS.",
    date: "06-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Azure introducción",
    subtitle: "Microsoft Azure",
    description: "Fundamentos de Azure.",
    date: "07-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Google Cloud Platform",
    subtitle: "GCP",
    description: "Introducción a Google Cloud Platform.",
    date: "08-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Containerization",
    subtitle: "Docker",
    description: "Uso de contenedores con Docker.",
    date: "11-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Kubernetes",
    subtitle: "Orquestación",
    description: "Orquestación de contenedores con Kubernetes.",
    date: "12-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Microservices architecture",
    subtitle: "Arquitectura microservicios",
    description: "Diseño de arquitecturas de microservicios.",
    date: "13-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Serverless computing",
    subtitle: "Computación sin servidor",
    description: "Desarrollo con arquitectura serverless.",
    date: "14-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GraphQL",
    subtitle: "Query language",
    description: "Uso de GraphQL para APIs.",
    date: "15-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "gRPC",
    subtitle: "RPC framework",
    description: "Comunicación entre servicios con gRPC.",
    date: "18-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "WebSockets",
    subtitle: "Comunicación bidireccional",
    description: "Implementación de WebSockets.",
    date: "19-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Real-time applications",
    subtitle: "Apps en tiempo real",
    description: "Desarrollo de aplicaciones en tiempo real.",
    date: "20-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Message queues",
    subtitle: "Colas de mensajes",
    description: "Uso de message queues para desacoplamiento.",
    date: "21-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "RabbitMQ",
    subtitle: "Message broker",
    description: "Implementación de RabbitMQ.",
    date: "22-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Redis",
    subtitle: "In-memory database",
    description: "Uso de Redis para caché y más.",
    date: "25-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "MongoDB",
    subtitle: "NoSQL database",
    description: "Trabajo con MongoDB.",
    date: "26-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "PostgreSQL advanced",
    subtitle: "Base de datos relacional",
    description: "Características avanzadas de PostgreSQL.",
    date: "27-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Database optimization",
    subtitle: "Optimización BD",
    description: "Técnicas de optimización de bases de datos.",
    date: "28-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Database scaling",
    subtitle: "Escalabilidad BD",
    description: "Estrategias de escalado de bases de datos.",
    date: "29-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Sharding",
    subtitle: "Particionamiento horizontal",
    description: "Implementación de sharding en bases de datos.",
    date: "01-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Replication",
    subtitle: "Replicación de datos",
    description: "Configuración de replicación de bases de datos.",
    date: "02-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Backup strategies",
    subtitle: "Estrategias de backup",
    description: "Implementación de backups automáticos.",
    date: "03-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Disaster recovery",
    subtitle: "Recuperación desastres",
    description: "Planes de recuperación ante desastres.",
    date: "04-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "High availability",
    subtitle: "Alta disponibilidad",
    description: "Diseño de sistemas de alta disponibilidad.",
    date: "05-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Load balancing",
    subtitle: "Balanceo de carga",
    description: "Implementación de balanceadores de carga.",
    date: "08-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Caching strategies",
    subtitle: "Estrategias de caché",
    description: "Diferentes niveles y estrategias de caché.",
    date: "09-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "CDN usage",
    subtitle: "Content Delivery Network",
    description: "Uso de CDN para mejorar rendimiento.",
    date: "10-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Performance optimization",
    subtitle: "Optimización rendimiento",
    description: "Técnicas de optimización de rendimiento web.",
    date: "11-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Profiling tools",
    subtitle: "Herramientas profiling",
    description: "Uso de herramientas de profiling.",
    date: "12-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Metrics and KPIs",
    subtitle: "Métricas e indicadores",
    description: "Definición de métricas y KPIs importantes.",
    date: "15-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SLA y SLO",
    subtitle: "Service Level Agreements",
    description: "Definición de SLA y SLO en servicios.",
    date: "16-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Incident management",
    subtitle: "Gestión de incidentes",
    description: "Procesos de gestión de incidentes.",
    date: "17-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Postmortems",
    subtitle: "Análisis post-incidente",
    description: "Cómo realizar postmortems efectivos.",
    date: "18-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "On-call rotation",
    subtitle: "Guardias",
    description: "Organización de guardias de soporte.",
    date: "19-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Runbooks",
    subtitle: "Documentación operacional",
    description: "Creación de runbooks para operaciones.",
    date: "22-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Automation",
    subtitle: "Automatización",
    description: "Automatización de tareas operacionales.",
    date: "23-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Infrastructure as Code",
    subtitle: "IaC",
    description: "Gestión de infraestructura como código.",
    date: "24-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Terraform",
    subtitle: "Provisionamiento",
    description: "Uso de Terraform para provisionar infraestructura.",
    date: "25-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ansible",
    subtitle: "Configuration management",
    description: "Gestión de configuración con Ansible.",
    date: "26-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CI/CD pipelines",
    subtitle: "Integración continua",
    description: "Diseño de pipelines CI/CD efectivos.",
    date: "29-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Jenkins",
    subtitle: "Automation server",
    description: "Uso de Jenkins para CI/CD.",
    date: "30-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GitLab CI",
    subtitle: "CI/CD integrado",
    description: "Implementación de CI/CD con GitLab.",
    date: "01-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GitHub Actions advanced",
    subtitle: "Workflows complejos",
    description: "Workflows avanzados con GitHub Actions.",
    date: "02-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Feature flags",
    subtitle: "Feature toggles",
    description: "Implementación de feature flags.",
    date: "03-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Blue-green deployment",
    subtitle: "Estrategia despliegue",
    description: "Implementación de despliegues blue-green.",
    date: "06-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Canary releases",
    subtitle: "Despliegues canary",
    description: "Estrategia de despliegues canary.",
    date: "07-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Rolling deployments",
    subtitle: "Despliegues progresivos",
    description: "Implementación de rolling deployments.",
    date: "08-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Rollback strategies",
    subtitle: "Estrategias rollback",
    description: "Planificación de rollbacks automáticos.",
    date: "09-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Security best practices",
    subtitle: "Mejores prácticas seguridad",
    description: "Prácticas de seguridad en desarrollo.",
    date: "10-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "OWASP Top 10",
    subtitle: "Vulnerabilidades comunes",
    description: "Las 10 vulnerabilidades más comunes.",
    date: "13-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SQL injection prevention",
    subtitle: "Prevención inyección SQL",
    description: "Técnicas para prevenir inyección SQL.",
    date: "14-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "XSS prevention",
    subtitle: "Prevención Cross-Site Scripting",
    description: "Protección contra ataques XSS.",
    date: "15-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "CSRF protection",
    subtitle: "Protección CSRF",
    description: "Implementación de protección CSRF.",
    date: "16-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Authentication mechanisms",
    subtitle: "Mecanismos autenticación",
    description: "Diferentes mecanismos de autenticación.",
    date: "17-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "OAuth 2.0",
    subtitle: "Protocolo autorización",
    description: "Implementación de OAuth 2.0.",
    date: "20-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JWT tokens",
    subtitle: "JSON Web Tokens",
    description: "Uso de JWT para autenticación.",
    date: "21-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Session management",
    subtitle: "Gestión de sesiones",
    description: "Manejo seguro de sesiones de usuario.",
    date: "22-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Password hashing",
    subtitle: "Hash de contraseñas",
    description: "Almacenamiento seguro de contraseñas.",
    date: "23-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Two-factor authentication",
    subtitle: "Autenticación dos factores",
    description: "Implementación de 2FA.",
    date: "24-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Encryption",
    subtitle: "Cifrado de datos",
    description: "Técnicas de cifrado de datos.",
    date: "27-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "HTTPS y TLS",
    subtitle: "Comunicación segura",
    description: "Configuración de HTTPS y certificados TLS.",
    date: "28-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Security headers",
    subtitle: "Cabeceras de seguridad",
    description: "Configuración de security headers HTTP.",
    date: "29-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Content Security Policy",
    subtitle: "CSP",
    description: "Implementación de Content Security Policy.",
    date: "30-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Rate limiting",
    subtitle: "Limitación de peticiones",
    description: "Implementación de rate limiting en APIs.",
    date: "31-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "API security",
    subtitle: "Seguridad en APIs",
    description: "Mejores prácticas de seguridad para APIs.",
    date: "03-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API versioning",
    subtitle: "Versionado de APIs",
    description: "Estrategias de versionado de APIs.",
    date: "04-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "API documentation standards",
    subtitle: "Estándares documentación",
    description: "Estándares para documentar APIs.",
    date: "05-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API testing",
    subtitle: "Testing de APIs",
    description: "Herramientas y técnicas para testear APIs.",
    date: "06-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Postman advanced",
    subtitle: "Testing API avanzado",
    description: "Uso avanzado de Postman para testing.",
    date: "07-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API mocking",
    subtitle: "Mock de APIs",
    description: "Creación de mocks para desarrollo y testing.",
    date: "10-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Contract testing",
    subtitle: "Testing de contratos",
    description: "Implementación de contract testing.",
    date: "11-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Load testing",
    subtitle: "Pruebas de carga",
    description: "Herramientas para pruebas de carga.",
    date: "12-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Stress testing",
    subtitle: "Pruebas de estrés",
    description: "Identificación de límites del sistema.",
    date: "13-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Penetration testing",
    subtitle: "Pruebas de penetración",
    description: "Introducción a pen testing.",
    date: "14-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Security audits",
    subtitle: "Auditorías de seguridad",
    description: "Realización de auditorías de seguridad.",
    date: "17-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Compliance standards",
    subtitle: "Estándares de cumplimiento",
    description: "Comprensión de estándares como ISO 27001.",
    date: "18-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Data protection",
    subtitle: "Protección de datos",
    description: "Cumplimiento de normativas de protección de datos.",
    date: "19-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Privacy by design",
    subtitle: "Privacidad por diseño",
    description: "Principios de privacy by design.",
    date: "20-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ethical hacking",
    subtitle: "Hacking ético",
    description: "Fundamentos de hacking ético.",
    date: "21-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Bug bounty programs",
    subtitle: "Programas recompensas",
    description: "Participación en programas de bug bounty.",
    date: "24-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Vulnerability disclosure",
    subtitle: "Divulgación vulnerabilidades",
    description: "Proceso de divulgación responsable.",
    date: "25-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Secure coding practices",
    subtitle: "Código seguro",
    description: "Prácticas de codificación segura.",
    date: "26-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Code signing",
    subtitle: "Firma de código",
    description: "Importancia y proceso de firma de código.",
    date: "27-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Supply chain security",
    subtitle: "Seguridad cadena suministro",
    description: "Seguridad en dependencias y bibliotecas.",
    date: "28-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Dependency scanning",
    subtitle: "Escaneo dependencias",
    description: "Herramientas para escanear vulnerabilidades.",
    date: "01-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Static code analysis",
    subtitle: "Análisis estático",
    description: "Herramientas de análisis estático de código.",
    date: "02-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Dynamic code analysis",
    subtitle: "Análisis dinámico",
    description: "Técnicas de análisis dinámico de código.",
    date: "03-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Threat modeling",
    subtitle: "Modelado de amenazas",
    description: "Identificación y mitigación de amenazas.",
    date: "04-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Risk assessment",
    subtitle: "Evaluación de riesgos",
    description: "Metodologías de evaluación de riesgos.",
    date: "05-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Security awareness",
    subtitle: "Concienciación seguridad",
    description: "Importancia de la concienciación en seguridad.",
    date: "08-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Phishing awareness",
    subtitle: "Prevención phishing",
    description: "Identificación y prevención de phishing.",
    date: "09-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Social engineering",
    subtitle: "Ingeniería social",
    description: "Comprensión de ataques de ingeniería social.",
    date: "10-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Incident response plan",
    subtitle: "Plan respuesta incidentes",
    description: "Creación de plan de respuesta a incidentes.",
    date: "11-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Business continuity",
    subtitle: "Continuidad del negocio",
    description: "Planificación de continuidad del negocio.",
    date: "12-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Disaster recovery drills",
    subtitle: "Simulacros recuperación",
    description: "Realización de simulacros de recuperación.",
    date: "15-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Crisis communication",
    subtitle: "Comunicación crisis",
    description: "Estrategias de comunicación en crisis.",
    date: "16-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Stakeholder management",
    subtitle: "Gestión stakeholders",
    description: "Manejo de relaciones con stakeholders.",
    date: "17-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Project management basics",
    subtitle: "Fundamentos gestión proyectos",
    description: "Principios básicos de gestión de proyectos.",
    date: "18-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Agile at scale",
    subtitle: "Agile escalado",
    description: "Frameworks ágiles para grandes organizaciones.",
    date: "19-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SAFe framework",
    subtitle: "Scaled Agile Framework",
    description: "Introducción al framework SAFe.",
    date: "22-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LeSS framework",
    subtitle: "Large Scale Scrum",
    description: "Aplicación de Scrum a gran escala.",
    date: "23-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Nexus framework",
    subtitle: "Scrum escalado",
    description: "Framework Nexus para equipos Scrum.",
    date: "24-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Product ownership",
    subtitle: "Rol Product Owner",
    description: "Responsabilidades del Product Owner.",
    date: "26-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Product roadmap",
    subtitle: "Hoja de ruta producto",
    description: "Creación de roadmaps de producto.",
    date: "29-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Feature prioritization",
    subtitle: "Priorización features",
    description: "Técnicas de priorización de características.",
    date: "30-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "User research",
    subtitle: "Investigación usuarios",
    description: "Métodos de investigación de usuarios.",
    date: "31-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "User personas",
    subtitle: "Personas de usuario",
    description: "Creación de personas efectivas.",
    date: "02-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Customer journey mapping",
    subtitle: "Mapeo viaje cliente",
    description: "Técnicas de customer journey mapping.",
    date: "05-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "UX design basics",
    subtitle: "Fundamentos UX",
    description: "Principios básicos de diseño UX.",
    date: "06-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "UI design principles",
    subtitle: "Principios diseño UI",
    description: "Principios fundamentales de diseño de interfaces.",
    date: "07-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Design systems",
    subtitle: "Sistemas de diseño",
    description: "Creación y mantenimiento de design systems.",
    date: "08-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Wireframing",
    subtitle: "Prototipado básico",
    description: "Técnicas de wireframing para interfaces.",
    date: "09-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Prototyping",
    subtitle: "Creación prototipos",
    description: "Herramientas y técnicas de prototipado.",
    date: "12-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Usability testing",
    subtitle: "Pruebas usabilidad",
    description: "Realización de pruebas de usabilidad.",
    date: "13-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "A/B testing design",
    subtitle: "Testing diseño",
    description: "Pruebas A/B para decisiones de diseño.",
    date: "14-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Conversion optimization",
    subtitle: "Optimización conversión",
    description: "Técnicas de optimización de conversión.",
    date: "15-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Growth hacking",
    subtitle: "Crecimiento rápido",
    description: "Estrategias de growth hacking.",
    date: "16-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Viral loops",
    subtitle: "Crecimiento viral",
    description: "Diseño de mecanismos de crecimiento viral.",
    date: "19-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retention strategies",
    subtitle: "Estrategias retención",
    description: "Técnicas para retener usuarios.",
    date: "20-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Churn analysis",
    subtitle: "Análisis abandono",
    description: "Análisis y reducción de churn.",
    date: "21-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Customer feedback loops",
    subtitle: "Feedback clientes",
    description: "Establecimiento de ciclos de feedback.",
    date: "22-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Net Promoter Score",
    subtitle: "NPS",
    description: "Medición y mejora del NPS.",
    date: "23-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Customer satisfaction",
    subtitle: "Satisfacción cliente",
    description: "Medición de satisfacción del cliente.",
    date: "26-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Support systems",
    subtitle: "Sistemas de soporte",
    description: "Implementación de sistemas de soporte.",
    date: "27-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Chatbots",
    subtitle: "Asistentes automáticos",
    description: "Desarrollo de chatbots para soporte.",
    date: "28-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI and Machine Learning intro",
    subtitle: "IA y ML",
    description: "Introducción a IA y Machine Learning.",
    date: "29-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "ML algorithms",
    subtitle: "Algoritmos ML",
    description: "Algoritmos básicos de Machine Learning.",
    date: "30-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Neural networks",
    subtitle: "Redes neuronales",
    description: "Fundamentos de redes neuronales.",
    date: "02-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Deep learning",
    subtitle: "Aprendizaje profundo",
    description: "Introducción al deep learning.",
    date: "03-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Natural Language Processing",
    subtitle: "Procesamiento lenguaje",
    description: "Fundamentos de NLP.",
    date: "04-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Computer Vision",
    subtitle: "Visión por computador",
    description: "Introducción a Computer Vision.",
    date: "05-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI ethics",
    subtitle: "Ética en IA",
    description: "Consideraciones éticas en IA.",
    date: "06-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Bias in AI",
    subtitle: "Sesgos en IA",
    description: "Identificación y mitigación de sesgos.",
    date: "09-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI explainability",
    subtitle: "IA explicable",
    description: "Importancia de la explicabilidad en IA.",
    date: "10-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AI governance",
    subtitle: "Gobernanza IA",
    description: "Frameworks de gobernanza para IA.",
    date: "11-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Blockchain basics",
    subtitle: "Fundamentos blockchain",
    description: "Introducción a tecnología blockchain.",
    date: "12-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Smart contracts",
    subtitle: "Contratos inteligentes",
    description: "Desarrollo de smart contracts.",
    date: "13-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Web3 introduction",
    subtitle: "Web descentralizada",
    description: "Fundamentos de Web3.",
    date: "16-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Emerging technologies",
    subtitle: "Tecnologías emergentes",
    description: "Panorama de tecnologías emergentes.",
    date: "17-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Future of development",
    subtitle: "Futuro del desarrollo",
    description: "Tendencias futuras en desarrollo de software.",
    date: "18-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Career planning",
    subtitle: "Planificación carrera",
    description: "Estrategias de planificación de carrera.",
    date: "19-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Lifelong learning",
    subtitle: "Aprendizaje permanente",
    description: "Importancia del aprendizaje continuo.",
    date: "20-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Inicio curso DAM",
    subtitle: "Presentación del ciclo",
    description: "Comienzo del primer curso de Desarrollo de Aplicaciones Multiplataforma.",
    date: "09-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Instalación entorno",
    subtitle: "Configuración inicial",
    description: "Instalación de herramientas necesarias para el desarrollo.",
    date: "10-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Introducción Java",
    subtitle: "Sintaxis básica",
    description: "Primeros pasos con el lenguaje Java y su sintaxis.",
    date: "11-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Variables y tipos",
    subtitle: "Tipos de datos",
    description: "Estudio de variables primitivas y tipos de referencia en Java.",
    date: "12-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Operadores Java",
    subtitle: "Operadores lógicos",
    description: "Uso de operadores aritméticos, lógicos y relacionales.",
    date: "13-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Estructuras condicionales",
    subtitle: "If-else y switch",
    description: "Implementación de estructuras de decisión en programas.",
    date: "16-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Bucles en Java",
    subtitle: "For, while, do-while",
    description: "Uso de estructuras iterativas para repetir código.",
    date: "17-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Programación",
    subtitle: "Java básico",
    description: "Desarrollo del primer programa en Java utilizando estructuras básicas.",
    date: "18-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Arrays en Java",
    subtitle: "Colecciones básicas",
    description: "Declaración, inicialización y uso de arrays unidimensionales.",
    date: "19-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Arrays multidimensionales",
    subtitle: "Matrices",
    description: "Trabajo con arrays de dos o más dimensiones.",
    date: "20-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Métodos en Java",
    subtitle: "Funciones",
    description: "Creación y uso de métodos para modularizar código.",
    date: "23-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Sobrecarga de métodos",
    subtitle: "Polimorfismo básico",
    description: "Definición de múltiples métodos con el mismo nombre.",
    date: "24-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entornos Desarrollo",
    subtitle: "Uso de IDEs",
    description: "Aprendizaje del uso de IntelliJ y Visual Studio Code.",
    date: "25-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Depuración de código",
    subtitle: "Debugging",
    description: "Técnicas de depuración y detección de errores.",
    date: "26-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Programación orientada a objetos",
    subtitle: "POO introducción",
    description: "Conceptos básicos de la programación orientada a objetos.",
    date: "27-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Clases y objetos",
    subtitle: "Instancias",
    description: "Definición de clases y creación de objetos en Java.",
    date: "30-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Constructores",
    subtitle: "Inicialización de objetos",
    description: "Uso de constructores para inicializar objetos.",
    date: "01-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Práctica Bases Datos",
    subtitle: "Modelo relacional",
    description: "Diseño de una base de datos relacional y normalización.",
    date: "02-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Encapsulación",
    subtitle: "Modificadores de acceso",
    description: "Uso de public, private y protected en Java.",
    date: "03-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Getters y Setters",
    subtitle: "Acceso controlado",
    description: "Implementación de métodos de acceso a atributos privados.",
    date: "04-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Herencia en Java",
    subtitle: "Relaciones entre clases",
    description: "Uso de herencia para reutilizar código.",
    date: "07-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Polimorfismo",
    subtitle: "Override y overload",
    description: "Implementación de polimorfismo en Java.",
    date: "08-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entrega UML",
    subtitle: "Diagramas",
    description: "Entrega de diagramas de clases y casos de uso.",
    date: "09-10-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Clases abstractas",
    subtitle: "Abstracción",
    description: "Definición y uso de clases abstractas.",
    date: "10-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Interfaces en Java",
    subtitle: "Contratos de métodos",
    description: "Implementación de interfaces para definir comportamientos.",
    date: "11-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Collections Framework",
    subtitle: "List, Set, Map",
    description: "Uso de colecciones en Java para almacenar datos.",
    date: "14-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "ArrayList y LinkedList",
    subtitle: "Listas dinámicas",
    description: "Diferencias y uso de ArrayList y LinkedList.",
    date: "15-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "HashMap y TreeMap",
    subtitle: "Mapas clave-valor",
    description: "Almacenamiento de datos en estructuras de mapas.",
    date: "16-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "HashSet y TreeSet",
    subtitle: "Conjuntos únicos",
    description: "Uso de sets para almacenar elementos sin duplicados.",
    date: "17-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Programación",
    subtitle: "Evaluación teórica",
    description: "Examen sobre variables, condicionales y bucles.",
    date: "18-10-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Manejo de excepciones",
    subtitle: "Try-catch-finally",
    description: "Gestión de errores en tiempo de ejecución.",
    date: "21-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Excepciones personalizadas",
    subtitle: "Custom exceptions",
    description: "Creación de excepciones propias para casos específicos.",
    date: "22-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entrada y salida",
    subtitle: "I/O en Java",
    description: "Lectura y escritura de datos desde consola.",
    date: "23-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Archivos de texto",
    subtitle: "File handling",
    description: "Manipulación de archivos de texto en Java.",
    date: "24-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Serialización",
    subtitle: "Objetos persistentes",
    description: "Convertir objetos en flujos de bytes para almacenamiento.",
    date: "25-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Marcas",
    subtitle: "HTML y CSS",
    description: "Creación de una página web estática con HTML5 y CSS3.",
    date: "28-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Estructura HTML",
    subtitle: "Etiquetas básicas",
    description: "Uso de etiquetas HTML para estructurar contenido.",
    date: "29-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Formularios HTML",
    subtitle: "Inputs y validación",
    description: "Creación de formularios interactivos en HTML.",
    date: "30-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CSS básico",
    subtitle: "Selectores y propiedades",
    description: "Aplicación de estilos básicos con CSS.",
    date: "31-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Modelo de caja CSS",
    subtitle: "Box model",
    description: "Entender margin, border, padding y content.",
    date: "04-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Introducción SQL",
    subtitle: "Consultas básicas",
    description: "Primeras consultas SELECT, INSERT y UPDATE.",
    date: "05-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cláusula WHERE",
    subtitle: "Filtrado de datos",
    description: "Uso de WHERE para filtrar resultados en consultas.",
    date: "06-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JOIN en SQL",
    subtitle: "Relaciones entre tablas",
    description: "Combinación de datos de múltiples tablas.",
    date: "07-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Funciones agregadas",
    subtitle: "COUNT, SUM, AVG",
    description: "Uso de funciones para cálculos en SQL.",
    date: "08-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GROUP BY y HAVING",
    subtitle: "Agrupación de datos",
    description: "Agrupar resultados y aplicar condiciones a grupos.",
    date: "11-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Trabajo Grupo",
    subtitle: "Aplicación de consola",
    description: "Desarrollo colaborativo de una aplicación en Java.",
    date: "12-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Subconsultas SQL",
    subtitle: "Queries anidadas",
    description: "Uso de subconsultas dentro de otras consultas.",
    date: "13-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Índices en bases de datos",
    subtitle: "Optimización",
    description: "Creación de índices para mejorar rendimiento.",
    date: "14-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Transacciones SQL",
    subtitle: "ACID properties",
    description: "Uso de transacciones para garantizar integridad de datos.",
    date: "15-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Vistas en SQL",
    subtitle: "Consultas guardadas",
    description: "Creación y uso de vistas para simplificar consultas.",
    date: "18-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Procedimientos almacenados",
    subtitle: "Stored procedures",
    description: "Creación de procedimientos reutilizables en la base de datos.",
    date: "19-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Control Versiones",
    subtitle: "Git y GitHub",
    description: "Uso de repositorios, commits y ramas.",
    date: "20-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Ramas en Git",
    subtitle: "Branching",
    description: "Creación y fusión de ramas en repositorios.",
    date: "21-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Merge y conflictos",
    subtitle: "Resolución de conflictos",
    description: "Manejo de conflictos al fusionar ramas.",
    date: "22-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Pull requests",
    subtitle: "Revisión de código",
    description: "Uso de pull requests para integrar cambios.",
    date: "25-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GitHub Actions",
    subtitle: "CI/CD básico",
    description: "Automatización de pruebas y despliegues.",
    date: "26-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Gitflow workflow",
    subtitle: "Flujo de trabajo",
    description: "Implementación de estrategias de branching.",
    date: "27-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tags y releases",
    subtitle: "Versiones",
    description: "Creación de versiones estables del proyecto.",
    date: "28-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Bases Datos",
    subtitle: "SQL",
    description: "Prueba práctica de consultas y diseño de tablas.",
    date: "29-11-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Flexbox CSS",
    subtitle: "Layout flexible",
    description: "Diseño de layouts responsive con Flexbox.",
    date: "02-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Grid CSS",
    subtitle: "Layout en cuadrícula",
    description: "Uso de CSS Grid para layouts complejos.",
    date: "03-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Media queries",
    subtitle: "Diseño responsive",
    description: "Adaptación de estilos según tamaño de pantalla.",
    date: "04-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Bootstrap framework",
    subtitle: "CSS framework",
    description: "Uso de Bootstrap para desarrollo rápido.",
    date: "05-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JavaScript introducción",
    subtitle: "Sintaxis básica",
    description: "Primeros pasos con JavaScript en el navegador.",
    date: "06-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "DOM manipulation",
    subtitle: "Interacción con HTML",
    description: "Manipulación del DOM con JavaScript.",
    date: "09-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Proyecto Web",
    subtitle: "Web responsive",
    description: "Adaptación de la web a dispositivos móviles.",
    date: "10-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Eventos JavaScript",
    subtitle: "Event listeners",
    description: "Manejo de eventos del usuario en páginas web.",
    date: "11-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Promesas JavaScript",
    subtitle: "Asincronía",
    description: "Uso de promesas para operaciones asíncronas.",
    date: "12-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Async/Await",
    subtitle: "Sintaxis moderna",
    description: "Simplificación de código asíncrono.",
    date: "13-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Fetch API",
    subtitle: "Peticiones HTTP",
    description: "Realizar peticiones a APIs externas.",
    date: "16-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JSON en JavaScript",
    subtitle: "Formato de datos",
    description: "Trabajo con objetos JSON en JavaScript.",
    date: "17-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Notas Evaluación",
    subtitle: "Resultados",
    description: "Publicación de notas de la primera evaluación.",
    date: "18-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LocalStorage",
    subtitle: "Almacenamiento local",
    description: "Guardar datos en el navegador del usuario.",
    date: "19-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SessionStorage",
    subtitle: "Almacenamiento temporal",
    description: "Uso de almacenamiento de sesión en navegadores.",
    date: "20-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cookies JavaScript",
    subtitle: "Datos persistentes",
    description: "Creación y gestión de cookies.",
    date: "23-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Vacaciones Navidad",
    subtitle: "Descanso",
    description: "Periodo de vacaciones navideñas.",
    date: "24-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Año Nuevo",
    subtitle: "Celebración",
    description: "Inicio del nuevo año.",
    date: "01-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Segunda Evaluación",
    subtitle: "Nuevos contenidos",
    description: "Comienzo de nuevos temas y módulos.",
    date: "08-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "TypeScript introducción",
    subtitle: "JavaScript tipado",
    description: "Primeros pasos con TypeScript.",
    date: "09-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tipos en TypeScript",
    subtitle: "Type system",
    description: "Sistema de tipos estático en TypeScript.",
    date: "10-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Interfaces TypeScript",
    subtitle: "Contratos de objetos",
    description: "Definición de estructuras de datos con interfaces.",
    date: "13-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Generics TypeScript",
    subtitle: "Tipos genéricos",
    description: "Uso de generics para código reutilizable.",
    date: "14-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Introducción Android",
    subtitle: "Apps móviles",
    description: "Primer contacto con Android Studio.",
    date: "15-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "XML en Android",
    subtitle: "Diseño de layouts",
    description: "Creación de interfaces con XML.",
    date: "16-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Componentes Android",
    subtitle: "Views y ViewGroups",
    description: "Uso de componentes básicos de UI.",
    date: "17-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ConstraintLayout",
    subtitle: "Layout avanzado",
    description: "Diseño de interfaces con ConstraintLayout.",
    date: "20-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "RecyclerView",
    subtitle: "Listas eficientes",
    description: "Implementación de listas optimizadas en Android.",
    date: "21-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Intents Android",
    subtitle: "Navegación entre Activities",
    description: "Uso de Intents para navegación.",
    date: "22-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Fragments Android",
    subtitle: "UI modular",
    description: "Creación de interfaces modulares con Fragments.",
    date: "23-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SharedPreferences",
    subtitle: "Almacenamiento local",
    description: "Guardar preferencias del usuario en Android.",
    date: "24-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Práctica Android",
    subtitle: "Activities",
    description: "Creación de una app con varias pantallas.",
    date: "27-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SQLite en Android",
    subtitle: "Base de datos local",
    description: "Uso de SQLite para almacenamiento persistente.",
    date: "28-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Room Database",
    subtitle: "ORM Android",
    description: "Uso de Room para acceso a base de datos.",
    date: "29-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "MVVM Architecture",
    subtitle: "Patrón arquitectónico",
    description: "Implementación del patrón MVVM en Android.",
    date: "30-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LiveData y ViewModel",
    subtitle: "Arquitectura Android",
    description: "Gestión de datos con LiveData y ViewModel.",
    date: "31-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Coroutines Kotlin",
    subtitle: "Programación asíncrona",
    description: "Uso de coroutines para tareas en background.",
    date: "03-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retrofit Android",
    subtitle: "Cliente HTTP",
    description: "Consumo de APIs REST con Retrofit.",
    date: "04-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Marcas",
    subtitle: "XML",
    description: "Examen sobre XML, DTD y XSD.",
    date: "05-02-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Glide y Picasso",
    subtitle: "Carga de imágenes",
    description: "Uso de librerías para cargar imágenes en Android.",
    date: "06-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Material Design",
    subtitle: "Diseño Android",
    description: "Implementación de componentes Material Design.",
    date: "07-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Navigation Component",
    subtitle: "Navegación Android",
    description: "Uso del Navigation Component para navegación.",
    date: "10-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "WorkManager",
    subtitle: "Tareas en background",
    description: "Programación de tareas diferidas en Android.",
    date: "11-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Notifications Android",
    subtitle: "Notificaciones push",
    description: "Implementación de notificaciones en Android.",
    date: "12-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firebase introducción",
    subtitle: "Backend as a service",
    description: "Configuración inicial de Firebase en Android.",
    date: "13-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Proyecto Bases Datos",
    subtitle: "CRUD",
    description: "Implementación de operaciones CRUD completas.",
    date: "14-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Firebase Authentication",
    subtitle: "Autenticación usuarios",
    description: "Implementación de login con Firebase.",
    date: "17-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firestore Database",
    subtitle: "Base de datos NoSQL",
    description: "Uso de Firestore para almacenar datos.",
    date: "18-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Firebase Storage",
    subtitle: "Almacenamiento de archivos",
    description: "Subida y descarga de archivos con Firebase Storage.",
    date: "19-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firebase Cloud Messaging",
    subtitle: "Notificaciones push",
    description: "Envío de notificaciones push con FCM.",
    date: "20-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Testing unitario",
    subtitle: "JUnit",
    description: "Creación de tests unitarios con JUnit.",
    date: "21-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Trabajo Acceso Datos",
    subtitle: "Ficheros",
    description: "Lectura y escritura de ficheros en Java.",
    date: "24-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Testing instrumentado",
    subtitle: "Espresso",
    description: "Tests de UI con Espresso en Android.",
    date: "25-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Mocking con Mockito",
    subtitle: "Tests con mocks",
    description: "Uso de Mockito para crear mocks en tests.",
    date: "26-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Code coverage",
    subtitle: "Cobertura de código",
    description: "Medición de cobertura de tests.",
    date: "27-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Continuous Integration",
    subtitle: "CI/CD pipelines",
    description: "Configuración de pipelines de integración continua.",
    date: "28-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Gradle build system",
    subtitle: "Automatización build",
    description: "Configuración avanzada de Gradle.",
    date: "03-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ProGuard y R8",
    subtitle: "Ofuscación de código",
    description: "Optimización y ofuscación de apps Android.",
    date: "04-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "App signing",
    subtitle: "Firma de aplicaciones",
    description: "Generación de keystore y firma de APK.",
    date: "05-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Play Store publishing",
    subtitle: "Publicación apps",
    description: "Pasos para publicar app en Google Play Store.",
    date: "06-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Examen Android",
    subtitle: "Evaluación práctica",
    description: "Desarrollo de una app funcional durante el examen.",
    date: "07-03-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "React Native introducción",
    subtitle: "Apps multiplataforma",
    description: "Primeros pasos con React Native.",
    date: "10-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Componentes React Native",
    subtitle: "View, Text, Image",
    description: "Uso de componentes básicos de React Native.",
    date: "11-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Estado y Props",
    subtitle: "Manejo de datos",
    description: "Gestión de estado y props en React Native.",
    date: "12-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Hooks React",
    subtitle: "useState y useEffect",
    description: "Uso de hooks en componentes funcionales.",
    date: "13-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "React Navigation",
    subtitle: "Navegación entre pantallas",
    description: "Implementación de navegación en React Native.",
    date: "14-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Final",
    subtitle: "Aplicación completa",
    description: "Inicio del proyecto integrador de todos los módulos.",
    date: "17-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "FlatList y SectionList",
    subtitle: "Listas optimizadas",
    description: "Renderizado eficiente de listas en React Native.",
    date: "18-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AsyncStorage",
    subtitle: "Almacenamiento local",
    description: "Guardar datos localmente en React Native.",
    date: "19-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Axios React Native",
    subtitle: "Cliente HTTP",
    description: "Consumo de APIs con Axios.",
    date: "20-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Context API",
    subtitle: "Estado global",
    description: "Manejo de estado global con Context.",
    date: "21-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Redux introducción",
    subtitle: "State management",
    description: "Gestión de estado con Redux.",
    date: "24-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Redux Toolkit",
    subtitle: "Redux moderno",
    description: "Uso de Redux Toolkit para simplificar Redux.",
    date: "25-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Styled Components",
    subtitle: "CSS en JS",
    description: "Estilizado de componentes con Styled Components.",
    date: "26-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Animaciones React Native",
    subtitle: "Animated API",
    description: "Creación de animaciones fluidas.",
    date: "27-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Gestos táctiles",
    subtitle: "PanResponder",
    description: "Manejo de gestos del usuario.",
    date: "28-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cámara y galería",
    subtitle: "Acceso multimedia",
    description: "Uso de cámara y acceso a galería de fotos.",
    date: "31-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Revisión Proyecto",
    subtitle: "Correcciones",
    description: "Mejoras y correcciones del proyecto final.",
    date: "02-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Geolocalización",
    subtitle: "GPS y mapas",
    description: "Uso de geolocalización en apps móviles.",
    date: "03-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Push Notifications",
    subtitle: "Notificaciones remotas",
    description: "Implementación de notificaciones push.",
    date: "04-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Deep linking",
    subtitle: "Enlaces profundos",
    description: "Navegación a pantallas específicas desde enlaces.",
    date: "07-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Biometría",
    subtitle: "Touch ID y Face ID",
    description: "Autenticación biométrica en apps.",
    date: "08-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Seguridad en apps",
    subtitle: "Best practices",
    description: "Prácticas de seguridad en desarrollo móvil.",
    date: "09-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Optimización rendimiento",
    subtitle: "Performance tuning",
    description: "Técnicas para mejorar rendimiento de apps.",
    date: "10-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Memory leaks",
    subtitle: "Gestión de memoria",
    description: "Detección y corrección de fugas de memoria.",
    date: "11-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Crashlytics",
    subtitle: "Monitoreo de errores",
    description: "Implementación de herramientas de monitoreo.",
    date: "14-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Analytics",
    subtitle: "Seguimiento de usuarios",
    description: "Implementación de analytics en apps.",
    date: "15-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "A/B Testing",
    subtitle: "Experimentación",
    description: "Pruebas A/B para optimizar experiencia.",
    date: "16-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "App Store Optimization",
    subtitle: "ASO",
    description: "Optimización para tiendas de aplicaciones.",
    date: "17-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Monetización apps",
    subtitle: "Modelos de negocio",
    description: "Estrategias de monetización de aplicaciones.",
    date: "18-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Entrega Final",
    subtitle: "Proyecto DAM",
    description: "Entrega definitiva del proyecto final.",
    date: "21-04-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "In-App Purchases",
    subtitle: "Compras integradas",
    description: "Implementación de compras dentro de la app.",
    date: "22-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Subscripciones",
    subtitle: "Modelo suscripción",
    description: "Implementación de sistema de suscripciones.",
    date: "23-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AdMob",
    subtitle: "Publicidad móvil",
    description: "Integración de anuncios con AdMob.",
    date: "24-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GDPR compliance",
    subtitle: "Protección datos",
    description: "Cumplimiento de regulaciones de privacidad.",
    date: "25-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Accesibilidad apps",
    subtitle: "Inclusión",
    description: "Diseño de apps accesibles para todos.",
    date: "28-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Internacionalización",
    subtitle: "i18n",
    description: "Soporte de múltiples idiomas en apps.",
    date: "29-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Localización",
    subtitle: "l10n",
    description: "Adaptación de apps a diferentes regiones.",
    date: "30-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Dark mode",
    subtitle: "Modo oscuro",
    description: "Implementación de tema oscuro en apps.",
    date: "02-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Adaptive layouts",
    subtitle: "Diseño adaptativo",
    description: "Interfaces que se adaptan a diferentes tamaños.",
    date: "05-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Presentación Proyecto",
    subtitle: "Defensa",
    description: "Exposición del proyecto delante del profesorado.",
    date: "06-05-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "WebView Android",
    subtitle: "Contenido web",
    description: "Integración de contenido web en apps nativas.",
    date: "07-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Hybrid apps",
    subtitle: "Apps híbridas",
    description: "Desarrollo de aplicaciones híbridas.",
    date: "08-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "PWA introducción",
    subtitle: "Progressive Web Apps",
    description: "Creación de Progressive Web Apps.",
    date: "09-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Service Workers",
    subtitle: "Funcionamiento offline",
    description: "Implementación de funcionalidad offline.",
    date: "12-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "App manifest",
    subtitle: "Configuración PWA",
    description: "Configuración de manifest para PWA.",
    date: "13-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cache strategies",
    subtitle: "Estrategias de caché",
    description: "Diferentes estrategias de caché en PWA.",
    date: "14-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Background sync",
    subtitle: "Sincronización background",
    description: "Sincronización de datos en segundo plano.",
    date: "15-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Web App Install",
    subtitle: "Instalación PWA",
    description: "Prompts de instalación de PWA.",
    date: "16-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Webpack configuración",
    subtitle: "Module bundler",
    description: "Configuración avanzada de Webpack.",
    date: "19-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Babel transpiler",
    subtitle: "JavaScript moderno",
    description: "Uso de Babel para compatibilidad.",
    date: "20-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ESLint y Prettier",
    subtitle: "Code quality",
    description: "Herramientas para mantener calidad de código.",
    date: "21-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Husky y hooks",
    subtitle: "Git hooks",
    description: "Automatización con hooks de Git.",
    date: "22-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Code review",
    subtitle: "Revisión de código",
    description: "Mejores prácticas para code review.",
    date: "23-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Pair programming",
    subtitle: "Programación en pareja",
    description: "Técnicas de pair programming.",
    date: "26-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Agile metodologías",
    subtitle: "Scrum y Kanban",
    description: "Introducción a metodologías ágiles.",
    date: "27-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Sprint planning",
    subtitle: "Planificación Scrum",
    description: "Cómo planificar sprints efectivamente.",
    date: "28-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Daily standups",
    subtitle: "Reuniones diarias",
    description: "Organización de daily standups.",
    date: "29-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retrospectivas",
    subtitle: "Mejora continua",
    description: "Cómo realizar retrospectivas efectivas.",
    date: "30-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "User stories",
    subtitle: "Historias de usuario",
    description: "Redacción de user stories efectivas.",
    date: "02-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Estimation técnicas",
    subtitle: "Planning poker",
    description: "Técnicas de estimación en equipos.",
    date: "03-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Velocity tracking",
    subtitle: "Seguimiento velocidad",
    description: "Medición de velocidad del equipo.",
    date: "04-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Burndown charts",
    subtitle: "Gráficos de progreso",
    description: "Uso de burndown charts en Scrum.",
    date: "05-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Technical debt",
    subtitle: "Deuda técnica",
    description: "Gestión de deuda técnica en proyectos.",
    date: "06-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Refactoring",
    subtitle: "Mejora de código",
    description: "Técnicas de refactoring de código.",
    date: "09-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Design patterns",
    subtitle: "Patrones de diseño",
    description: "Patrones de diseño comunes en desarrollo.",
    date: "10-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SOLID principles",
    subtitle: "Principios SOLID",
    description: "Aplicación de principios SOLID en código.",
    date: "11-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Clean code",
    subtitle: "Código limpio",
    description: "Prácticas para escribir código limpio.",
    date: "12-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Documentation",
    subtitle: "Documentación técnica",
    description: "Cómo documentar proyectos efectivamente.",
    date: "13-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API documentation",
    subtitle: "Swagger y OpenAPI",
    description: "Documentación de APIs con herramientas.",
    date: "16-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "README best practices",
    subtitle: "Archivos README",
    description: "Cómo escribir buenos archivos README.",
    date: "17-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Logging y monitoring",
    subtitle: "Observabilidad",
    description: "Implementación de logging y monitoring.",
    date: "18-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Error handling",
    subtitle: "Manejo de errores",
    description: "Estrategias de manejo de errores.",
    date: "19-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Fin Curso",
    subtitle: "DAM 1º",
    description: "Finalización del curso académico.",
    date: "20-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ceremonia graduación",
    subtitle: "Entrega diplomas",
    description: "Ceremonia de graduación del curso.",
    date: "23-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Portfolio development",
    subtitle: "Portafolio profesional",
    description: "Creación de portafolio de proyectos.",
    date: "24-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CV técnico",
    subtitle: "Curriculum vitae",
    description: "Elaboración de CV técnico para desarrolladores.",
    date: "25-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LinkedIn optimization",
    subtitle: "Perfil profesional",
    description: "Optimización de perfil de LinkedIn.",
    date: "26-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GitHub profile",
    subtitle: "Perfil GitHub",
    description: "Mejora de perfil de GitHub para empleabilidad.",
    date: "27-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Technical interviews",
    subtitle: "Entrevistas técnicas",
    description: "Preparación para entrevistas técnicas.",
    date: "30-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Coding challenges",
    subtitle: "Desafíos de código",
    description: "Práctica con desafíos de programación.",
    date: "01-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Algorithm practice",
    subtitle: "Algoritmos",
    description: "Práctica de algoritmos comunes.",
    date: "02-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Data structures review",
    subtitle: "Estructuras de datos",
    description: "Repaso de estructuras de datos fundamentales.",
    date: "03-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "System design",
    subtitle: "Diseño de sistemas",
    description: "Introducción al diseño de sistemas escalables.",
    date: "04-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Behavioral interviews",
    subtitle: "Entrevistas conductuales",
    description: "Preparación para preguntas conductuales.",
    date: "07-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Networking events",
    subtitle: "Eventos de networking",
    description: "Asistencia a eventos profesionales.",
    date: "08-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tech meetups",
    subtitle: "Encuentros tecnológicos",
    description: "Participación en meetups locales.",
    date: "09-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Open source contributions",
    subtitle: "Contribuciones OSS",
    description: "Cómo contribuir a proyectos open source.",
    date: "10-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Hackathons",
    subtitle: "Maratones de programación",
    description: "Participación en hackathons.",
    date: "11-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Side projects",
    subtitle: "Proyectos personales",
    description: "Desarrollo de proyectos personales.",
    date: "14-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Blog técnico",
    subtitle: "Escritura técnica",
    description: "Inicio de blog técnico personal.",
    date: "15-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tech talks",
    subtitle: "Charlas técnicas",
    description: "Preparación de charlas técnicas.",
    date: "16-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Mentorship",
    subtitle: "Mentoría",
    description: "Programas de mentoría para principiantes.",
    date: "17-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Community building",
    subtitle: "Construcción comunidad",
    description: "Participación en comunidades tech.",
    date: "18-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Continuous learning",
    subtitle: "Aprendizaje continuo",
    description: "Estrategias para seguir aprendiendo.",
    date: "21-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Online courses",
    subtitle: "Cursos online",
    description: "Plataformas de aprendizaje recomendadas.",
    date: "22-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tech podcasts",
    subtitle: "Podcasts tecnológicos",
    description: "Podcasts recomendados para desarrolladores.",
    date: "23-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tech books",
    subtitle: "Libros técnicos",
    description: "Libros imprescindibles para desarrolladores.",
    date: "24-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Certifications",
    subtitle: "Certificaciones",
    description: "Certificaciones relevantes para la carrera.",
    date: "25-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Specializations",
    subtitle: "Especializaciones",
    description: "Áreas de especialización en desarrollo.",
    date: "28-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Backend development",
    subtitle: "Desarrollo backend",
    description: "Profundización en desarrollo backend.",
    date: "29-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Frontend development",
    subtitle: "Desarrollo frontend",
    description: "Especialización en desarrollo frontend.",
    date: "30-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Full stack development",
    subtitle: "Desarrollo full stack",
    description: "Camino del desarrollador full stack.",
    date: "31-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Mobile development",
    subtitle: "Desarrollo móvil",
    description: "Especialización en desarrollo móvil.",
    date: "01-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "DevOps engineering",
    subtitle: "Ingeniería DevOps",
    description: "Introducción a la ingeniería DevOps.",
    date: "04-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cloud computing",
    subtitle: "Computación en nube",
    description: "Fundamentos de cloud computing.",
    date: "05-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AWS introducción",
    subtitle: "Amazon Web Services",
    description: "Primeros pasos con AWS.",
    date: "06-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Azure introducción",
    subtitle: "Microsoft Azure",
    description: "Fundamentos de Azure.",
    date: "07-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Google Cloud Platform",
    subtitle: "GCP",
    description: "Introducción a Google Cloud Platform.",
    date: "08-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Containerization",
    subtitle: "Docker",
    description: "Uso de contenedores con Docker.",
    date: "11-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Kubernetes",
    subtitle: "Orquestación",
    description: "Orquestación de contenedores con Kubernetes.",
    date: "12-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Microservices architecture",
    subtitle: "Arquitectura microservicios",
    description: "Diseño de arquitecturas de microservicios.",
    date: "13-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Serverless computing",
    subtitle: "Computación sin servidor",
    description: "Desarrollo con arquitectura serverless.",
    date: "14-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GraphQL",
    subtitle: "Query language",
    description: "Uso de GraphQL para APIs.",
    date: "15-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "gRPC",
    subtitle: "RPC framework",
    description: "Comunicación entre servicios con gRPC.",
    date: "18-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "WebSockets",
    subtitle: "Comunicación bidireccional",
    description: "Implementación de WebSockets.",
    date: "19-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Real-time applications",
    subtitle: "Apps en tiempo real",
    description: "Desarrollo de aplicaciones en tiempo real.",
    date: "20-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Message queues",
    subtitle: "Colas de mensajes",
    description: "Uso de message queues para desacoplamiento.",
    date: "21-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "RabbitMQ",
    subtitle: "Message broker",
    description: "Implementación de RabbitMQ.",
    date: "22-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Redis",
    subtitle: "In-memory database",
    description: "Uso de Redis para caché y más.",
    date: "25-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "MongoDB",
    subtitle: "NoSQL database",
    description: "Trabajo con MongoDB.",
    date: "26-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "PostgreSQL advanced",
    subtitle: "Base de datos relacional",
    description: "Características avanzadas de PostgreSQL.",
    date: "27-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Database optimization",
    subtitle: "Optimización BD",
    description: "Técnicas de optimización de bases de datos.",
    date: "28-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Database scaling",
    subtitle: "Escalabilidad BD",
    description: "Estrategias de escalado de bases de datos.",
    date: "29-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Sharding",
    subtitle: "Particionamiento horizontal",
    description: "Implementación de sharding en bases de datos.",
    date: "01-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Replication",
    subtitle: "Replicación de datos",
    description: "Configuración de replicación de bases de datos.",
    date: "02-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Backup strategies",
    subtitle: "Estrategias de backup",
    description: "Implementación de backups automáticos.",
    date: "03-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Disaster recovery",
    subtitle: "Recuperación desastres",
    description: "Planes de recuperación ante desastres.",
    date: "04-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "High availability",
    subtitle: "Alta disponibilidad",
    description: "Diseño de sistemas de alta disponibilidad.",
    date: "05-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Load balancing",
    subtitle: "Balanceo de carga",
    description: "Implementación de balanceadores de carga.",
    date: "08-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Caching strategies",
    subtitle: "Estrategias de caché",
    description: "Diferentes niveles y estrategias de caché.",
    date: "09-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "CDN usage",
    subtitle: "Content Delivery Network",
    description: "Uso de CDN para mejorar rendimiento.",
    date: "10-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Performance optimization",
    subtitle: "Optimización rendimiento",
    description: "Técnicas de optimización de rendimiento web.",
    date: "11-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Profiling tools",
    subtitle: "Herramientas profiling",
    description: "Uso de herramientas de profiling.",
    date: "12-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Metrics and KPIs",
    subtitle: "Métricas e indicadores",
    description: "Definición de métricas y KPIs importantes.",
    date: "15-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SLA y SLO",
    subtitle: "Service Level Agreements",
    description: "Definición de SLA y SLO en servicios.",
    date: "16-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Incident management",
    subtitle: "Gestión de incidentes",
    description: "Procesos de gestión de incidentes.",
    date: "17-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Postmortems",
    subtitle: "Análisis post-incidente",
    description: "Cómo realizar postmortems efectivos.",
    date: "18-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "On-call rotation",
    subtitle: "Guardias",
    description: "Organización de guardias de soporte.",
    date: "19-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Runbooks",
    subtitle: "Documentación operacional",
    description: "Creación de runbooks para operaciones.",
    date: "22-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Automation",
    subtitle: "Automatización",
    description: "Automatización de tareas operacionales.",
    date: "23-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Infrastructure as Code",
    subtitle: "IaC",
    description: "Gestión de infraestructura como código.",
    date: "24-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Terraform",
    subtitle: "Provisionamiento",
    description: "Uso de Terraform para provisionar infraestructura.",
    date: "25-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ansible",
    subtitle: "Configuration management",
    description: "Gestión de configuración con Ansible.",
    date: "26-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CI/CD pipelines",
    subtitle: "Integración continua",
    description: "Diseño de pipelines CI/CD efectivos.",
    date: "29-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Jenkins",
    subtitle: "Automation server",
    description: "Uso de Jenkins para CI/CD.",
    date: "30-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GitLab CI",
    subtitle: "CI/CD integrado",
    description: "Implementación de CI/CD con GitLab.",
    date: "01-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GitHub Actions advanced",
    subtitle: "Workflows complejos",
    description: "Workflows avanzados con GitHub Actions.",
    date: "02-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Feature flags",
    subtitle: "Feature toggles",
    description: "Implementación de feature flags.",
    date: "03-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Blue-green deployment",
    subtitle: "Estrategia despliegue",
    description: "Implementación de despliegues blue-green.",
    date: "06-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Canary releases",
    subtitle: "Despliegues canary",
    description: "Estrategia de despliegues canary.",
    date: "07-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Rolling deployments",
    subtitle: "Despliegues progresivos",
    description: "Implementación de rolling deployments.",
    date: "08-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Rollback strategies",
    subtitle: "Estrategias rollback",
    description: "Planificación de rollbacks automáticos.",
    date: "09-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Security best practices",
    subtitle: "Mejores prácticas seguridad",
    description: "Prácticas de seguridad en desarrollo.",
    date: "10-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "OWASP Top 10",
    subtitle: "Vulnerabilidades comunes",
    description: "Las 10 vulnerabilidades más comunes.",
    date: "13-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SQL injection prevention",
    subtitle: "Prevención inyección SQL",
    description: "Técnicas para prevenir inyección SQL.",
    date: "14-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "XSS prevention",
    subtitle: "Prevención Cross-Site Scripting",
    description: "Protección contra ataques XSS.",
    date: "15-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "CSRF protection",
    subtitle: "Protección CSRF",
    description: "Implementación de protección CSRF.",
    date: "16-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Authentication mechanisms",
    subtitle: "Mecanismos autenticación",
    description: "Diferentes mecanismos de autenticación.",
    date: "17-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "OAuth 2.0",
    subtitle: "Protocolo autorización",
    description: "Implementación de OAuth 2.0.",
    date: "20-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JWT tokens",
    subtitle: "JSON Web Tokens",
    description: "Uso de JWT para autenticación.",
    date: "21-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Session management",
    subtitle: "Gestión de sesiones",
    description: "Manejo seguro de sesiones de usuario.",
    date: "22-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Password hashing",
    subtitle: "Hash de contraseñas",
    description: "Almacenamiento seguro de contraseñas.",
    date: "23-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Two-factor authentication",
    subtitle: "Autenticación dos factores",
    description: "Implementación de 2FA.",
    date: "24-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Encryption",
    subtitle: "Cifrado de datos",
    description: "Técnicas de cifrado de datos.",
    date: "27-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "HTTPS y TLS",
    subtitle: "Comunicación segura",
    description: "Configuración de HTTPS y certificados TLS.",
    date: "28-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Security headers",
    subtitle: "Cabeceras de seguridad",
    description: "Configuración de security headers HTTP.",
    date: "29-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Content Security Policy",
    subtitle: "CSP",
    description: "Implementación de Content Security Policy.",
    date: "30-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Rate limiting",
    subtitle: "Limitación de peticiones",
    description: "Implementación de rate limiting en APIs.",
    date: "31-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "API security",
    subtitle: "Seguridad en APIs",
    description: "Mejores prácticas de seguridad para APIs.",
    date: "03-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API versioning",
    subtitle: "Versionado de APIs",
    description: "Estrategias de versionado de APIs.",
    date: "04-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "API documentation standards",
    subtitle: "Estándares documentación",
    description: "Estándares para documentar APIs.",
    date: "05-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API testing",
    subtitle: "Testing de APIs",
    description: "Herramientas y técnicas para testear APIs.",
    date: "06-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Postman advanced",
    subtitle: "Testing API avanzado",
    description: "Uso avanzado de Postman para testing.",
    date: "07-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API mocking",
    subtitle: "Mock de APIs",
    description: "Creación de mocks para desarrollo y testing.",
    date: "10-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Contract testing",
    subtitle: "Testing de contratos",
    description: "Implementación de contract testing.",
    date: "11-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Load testing",
    subtitle: "Pruebas de carga",
    description: "Herramientas para pruebas de carga.",
    date: "12-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Stress testing",
    subtitle: "Pruebas de estrés",
    description: "Identificación de límites del sistema.",
    date: "13-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Penetration testing",
    subtitle: "Pruebas de penetración",
    description: "Introducción a pen testing.",
    date: "14-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Security audits",
    subtitle: "Auditorías de seguridad",
    description: "Realización de auditorías de seguridad.",
    date: "17-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Compliance standards",
    subtitle: "Estándares de cumplimiento",
    description: "Comprensión de estándares como ISO 27001.",
    date: "18-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Data protection",
    subtitle: "Protección de datos",
    description: "Cumplimiento de normativas de protección de datos.",
    date: "19-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Privacy by design",
    subtitle: "Privacidad por diseño",
    description: "Principios de privacy by design.",
    date: "20-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ethical hacking",
    subtitle: "Hacking ético",
    description: "Fundamentos de hacking ético.",
    date: "21-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Bug bounty programs",
    subtitle: "Programas recompensas",
    description: "Participación en programas de bug bounty.",
    date: "24-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Vulnerability disclosure",
    subtitle: "Divulgación vulnerabilidades",
    description: "Proceso de divulgación responsable.",
    date: "25-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Secure coding practices",
    subtitle: "Código seguro",
    description: "Prácticas de codificación segura.",
    date: "26-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Code signing",
    subtitle: "Firma de código",
    description: "Importancia y proceso de firma de código.",
    date: "27-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Supply chain security",
    subtitle: "Seguridad cadena suministro",
    description: "Seguridad en dependencias y bibliotecas.",
    date: "28-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Dependency scanning",
    subtitle: "Escaneo dependencias",
    description: "Herramientas para escanear vulnerabilidades.",
    date: "01-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Static code analysis",
    subtitle: "Análisis estático",
    description: "Herramientas de análisis estático de código.",
    date: "02-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Dynamic code analysis",
    subtitle: "Análisis dinámico",
    description: "Técnicas de análisis dinámico de código.",
    date: "03-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Threat modeling",
    subtitle: "Modelado de amenazas",
    description: "Identificación y mitigación de amenazas.",
    date: "04-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Risk assessment",
    subtitle: "Evaluación de riesgos",
    description: "Metodologías de evaluación de riesgos.",
    date: "05-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Security awareness",
    subtitle: "Concienciación seguridad",
    description: "Importancia de la concienciación en seguridad.",
    date: "08-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Phishing awareness",
    subtitle: "Prevención phishing",
    description: "Identificación y prevención de phishing.",
    date: "09-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Social engineering",
    subtitle: "Ingeniería social",
    description: "Comprensión de ataques de ingeniería social.",
    date: "10-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Incident response plan",
    subtitle: "Plan respuesta incidentes",
    description: "Creación de plan de respuesta a incidentes.",
    date: "11-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Business continuity",
    subtitle: "Continuidad del negocio",
    description: "Planificación de continuidad del negocio.",
    date: "12-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Disaster recovery drills",
    subtitle: "Simulacros recuperación",
    description: "Realización de simulacros de recuperación.",
    date: "15-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Crisis communication",
    subtitle: "Comunicación crisis",
    description: "Estrategias de comunicación en crisis.",
    date: "16-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Stakeholder management",
    subtitle: "Gestión stakeholders",
    description: "Manejo de relaciones con stakeholders.",
    date: "17-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Project management basics",
    subtitle: "Fundamentos gestión proyectos",
    description: "Principios básicos de gestión de proyectos.",
    date: "18-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Agile at scale",
    subtitle: "Agile escalado",
    description: "Frameworks ágiles para grandes organizaciones.",
    date: "19-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SAFe framework",
    subtitle: "Scaled Agile Framework",
    description: "Introducción al framework SAFe.",
    date: "22-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LeSS framework",
    subtitle: "Large Scale Scrum",
    description: "Aplicación de Scrum a gran escala.",
    date: "23-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Nexus framework",
    subtitle: "Scrum escalado",
    description: "Framework Nexus para equipos Scrum.",
    date: "24-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Product ownership",
    subtitle: "Rol Product Owner",
    description: "Responsabilidades del Product Owner.",
    date: "26-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Product roadmap",
    subtitle: "Hoja de ruta producto",
    description: "Creación de roadmaps de producto.",
    date: "29-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Feature prioritization",
    subtitle: "Priorización features",
    description: "Técnicas de priorización de características.",
    date: "30-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "User research",
    subtitle: "Investigación usuarios",
    description: "Métodos de investigación de usuarios.",
    date: "31-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "User personas",
    subtitle: "Personas de usuario",
    description: "Creación de personas efectivas.",
    date: "02-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Customer journey mapping",
    subtitle: "Mapeo viaje cliente",
    description: "Técnicas de customer journey mapping.",
    date: "05-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "UX design basics",
    subtitle: "Fundamentos UX",
    description: "Principios básicos de diseño UX.",
    date: "06-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "UI design principles",
    subtitle: "Principios diseño UI",
    description: "Principios fundamentales de diseño de interfaces.",
    date: "07-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Design systems",
    subtitle: "Sistemas de diseño",
    description: "Creación y mantenimiento de design systems.",
    date: "08-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Wireframing",
    subtitle: "Prototipado básico",
    description: "Técnicas de wireframing para interfaces.",
    date: "09-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Prototyping",
    subtitle: "Creación prototipos",
    description: "Herramientas y técnicas de prototipado.",
    date: "12-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Usability testing",
    subtitle: "Pruebas usabilidad",
    description: "Realización de pruebas de usabilidad.",
    date: "13-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "A/B testing design",
    subtitle: "Testing diseño",
    description: "Pruebas A/B para decisiones de diseño.",
    date: "14-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Conversion optimization",
    subtitle: "Optimización conversión",
    description: "Técnicas de optimización de conversión.",
    date: "15-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Growth hacking",
    subtitle: "Crecimiento rápido",
    description: "Estrategias de growth hacking.",
    date: "16-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Viral loops",
    subtitle: "Crecimiento viral",
    description: "Diseño de mecanismos de crecimiento viral.",
    date: "19-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retention strategies",
    subtitle: "Estrategias retención",
    description: "Técnicas para retener usuarios.",
    date: "20-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Churn analysis",
    subtitle: "Análisis abandono",
    description: "Análisis y reducción de churn.",
    date: "21-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Customer feedback loops",
    subtitle: "Feedback clientes",
    description: "Establecimiento de ciclos de feedback.",
    date: "22-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Net Promoter Score",
    subtitle: "NPS",
    description: "Medición y mejora del NPS.",
    date: "23-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Customer satisfaction",
    subtitle: "Satisfacción cliente",
    description: "Medición de satisfacción del cliente.",
    date: "26-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Support systems",
    subtitle: "Sistemas de soporte",
    description: "Implementación de sistemas de soporte.",
    date: "27-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Chatbots",
    subtitle: "Asistentes automáticos",
    description: "Desarrollo de chatbots para soporte.",
    date: "28-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI and Machine Learning intro",
    subtitle: "IA y ML",
    description: "Introducción a IA y Machine Learning.",
    date: "29-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "ML algorithms",
    subtitle: "Algoritmos ML",
    description: "Algoritmos básicos de Machine Learning.",
    date: "30-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Neural networks",
    subtitle: "Redes neuronales",
    description: "Fundamentos de redes neuronales.",
    date: "02-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Deep learning",
    subtitle: "Aprendizaje profundo",
    description: "Introducción al deep learning.",
    date: "03-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Natural Language Processing",
    subtitle: "Procesamiento lenguaje",
    description: "Fundamentos de NLP.",
    date: "04-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Computer Vision",
    subtitle: "Visión por computador",
    description: "Introducción a Computer Vision.",
    date: "05-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI ethics",
    subtitle: "Ética en IA",
    description: "Consideraciones éticas en IA.",
    date: "06-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Bias in AI",
    subtitle: "Sesgos en IA",
    description: "Identificación y mitigación de sesgos.",
    date: "09-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI explainability",
    subtitle: "IA explicable",
    description: "Importancia de la explicabilidad en IA.",
    date: "10-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AI governance",
    subtitle: "Gobernanza IA",
    description: "Frameworks de gobernanza para IA.",
    date: "11-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Blockchain basics",
    subtitle: "Fundamentos blockchain",
    description: "Introducción a tecnología blockchain.",
    date: "12-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Smart contracts",
    subtitle: "Contratos inteligentes",
    description: "Desarrollo de smart contracts.",
    date: "13-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Web3 introduction",
    subtitle: "Web descentralizada",
    description: "Fundamentos de Web3.",
    date: "16-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Emerging technologies",
    subtitle: "Tecnologías emergentes",
    description: "Panorama de tecnologías emergentes.",
    date: "17-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Future of development",
    subtitle: "Futuro del desarrollo",
    description: "Tendencias futuras en desarrollo de software.",
    date: "18-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Career planning",
    subtitle: "Planificación carrera",
    description: "Estrategias de planificación de carrera.",
    date: "19-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Lifelong learning",
    subtitle: "Aprendizaje permanente",
    description: "Importancia del aprendizaje continuo.",
    date: "20-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  }
  ,{
    title: "Inicio curso DAM",
    subtitle: "Presentación del ciclo",
    description: "Comienzo del primer curso de Desarrollo de Aplicaciones Multiplataforma.",
    date: "09-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Instalación entorno",
    subtitle: "Configuración inicial",
    description: "Instalación de herramientas necesarias para el desarrollo.",
    date: "10-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Introducción Java",
    subtitle: "Sintaxis básica",
    description: "Primeros pasos con el lenguaje Java y su sintaxis.",
    date: "11-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Variables y tipos",
    subtitle: "Tipos de datos",
    description: "Estudio de variables primitivas y tipos de referencia en Java.",
    date: "12-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Operadores Java",
    subtitle: "Operadores lógicos",
    description: "Uso de operadores aritméticos, lógicos y relacionales.",
    date: "13-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Estructuras condicionales",
    subtitle: "If-else y switch",
    description: "Implementación de estructuras de decisión en programas.",
    date: "16-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Bucles en Java",
    subtitle: "For, while, do-while",
    description: "Uso de estructuras iterativas para repetir código.",
    date: "17-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Programación",
    subtitle: "Java básico",
    description: "Desarrollo del primer programa en Java utilizando estructuras básicas.",
    date: "18-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Arrays en Java",
    subtitle: "Colecciones básicas",
    description: "Declaración, inicialización y uso de arrays unidimensionales.",
    date: "19-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Arrays multidimensionales",
    subtitle: "Matrices",
    description: "Trabajo con arrays de dos o más dimensiones.",
    date: "20-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Métodos en Java",
    subtitle: "Funciones",
    description: "Creación y uso de métodos para modularizar código.",
    date: "23-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Sobrecarga de métodos",
    subtitle: "Polimorfismo básico",
    description: "Definición de múltiples métodos con el mismo nombre.",
    date: "24-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entornos Desarrollo",
    subtitle: "Uso de IDEs",
    description: "Aprendizaje del uso de IntelliJ y Visual Studio Code.",
    date: "25-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Depuración de código",
    subtitle: "Debugging",
    description: "Técnicas de depuración y detección de errores.",
    date: "26-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Programación orientada a objetos",
    subtitle: "POO introducción",
    description: "Conceptos básicos de la programación orientada a objetos.",
    date: "27-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Clases y objetos",
    subtitle: "Instancias",
    description: "Definición de clases y creación de objetos en Java.",
    date: "30-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Constructores",
    subtitle: "Inicialización de objetos",
    description: "Uso de constructores para inicializar objetos.",
    date: "01-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Práctica Bases Datos",
    subtitle: "Modelo relacional",
    description: "Diseño de una base de datos relacional y normalización.",
    date: "02-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Encapsulación",
    subtitle: "Modificadores de acceso",
    description: "Uso de public, private y protected en Java.",
    date: "03-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Getters y Setters",
    subtitle: "Acceso controlado",
    description: "Implementación de métodos de acceso a atributos privados.",
    date: "04-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Herencia en Java",
    subtitle: "Relaciones entre clases",
    description: "Uso de herencia para reutilizar código.",
    date: "07-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Polimorfismo",
    subtitle: "Override y overload",
    description: "Implementación de polimorfismo en Java.",
    date: "08-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entrega UML",
    subtitle: "Diagramas",
    description: "Entrega de diagramas de clases y casos de uso.",
    date: "09-10-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Clases abstractas",
    subtitle: "Abstracción",
    description: "Definición y uso de clases abstractas.",
    date: "10-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Interfaces en Java",
    subtitle: "Contratos de métodos",
    description: "Implementación de interfaces para definir comportamientos.",
    date: "11-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Collections Framework",
    subtitle: "List, Set, Map",
    description: "Uso de colecciones en Java para almacenar datos.",
    date: "14-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "ArrayList y LinkedList",
    subtitle: "Listas dinámicas",
    description: "Diferencias y uso de ArrayList y LinkedList.",
    date: "15-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "HashMap y TreeMap",
    subtitle: "Mapas clave-valor",
    description: "Almacenamiento de datos en estructuras de mapas.",
    date: "16-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "HashSet y TreeSet",
    subtitle: "Conjuntos únicos",
    description: "Uso de sets para almacenar elementos sin duplicados.",
    date: "17-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Programación",
    subtitle: "Evaluación teórica",
    description: "Examen sobre variables, condicionales y bucles.",
    date: "18-10-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Manejo de excepciones",
    subtitle: "Try-catch-finally",
    description: "Gestión de errores en tiempo de ejecución.",
    date: "21-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Excepciones personalizadas",
    subtitle: "Custom exceptions",
    description: "Creación de excepciones propias para casos específicos.",
    date: "22-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entrada y salida",
    subtitle: "I/O en Java",
    description: "Lectura y escritura de datos desde consola.",
    date: "23-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Archivos de texto",
    subtitle: "File handling",
    description: "Manipulación de archivos de texto en Java.",
    date: "24-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Serialización",
    subtitle: "Objetos persistentes",
    description: "Convertir objetos en flujos de bytes para almacenamiento.",
    date: "25-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Marcas",
    subtitle: "HTML y CSS",
    description: "Creación de una página web estática con HTML5 y CSS3.",
    date: "28-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Estructura HTML",
    subtitle: "Etiquetas básicas",
    description: "Uso de etiquetas HTML para estructurar contenido.",
    date: "29-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Formularios HTML",
    subtitle: "Inputs y validación",
    description: "Creación de formularios interactivos en HTML.",
    date: "30-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CSS básico",
    subtitle: "Selectores y propiedades",
    description: "Aplicación de estilos básicos con CSS.",
    date: "31-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Modelo de caja CSS",
    subtitle: "Box model",
    description: "Entender margin, border, padding y content.",
    date: "04-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Introducción SQL",
    subtitle: "Consultas básicas",
    description: "Primeras consultas SELECT, INSERT y UPDATE.",
    date: "05-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cláusula WHERE",
    subtitle: "Filtrado de datos",
    description: "Uso de WHERE para filtrar resultados en consultas.",
    date: "06-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JOIN en SQL",
    subtitle: "Relaciones entre tablas",
    description: "Combinación de datos de múltiples tablas.",
    date: "07-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Funciones agregadas",
    subtitle: "COUNT, SUM, AVG",
    description: "Uso de funciones para cálculos en SQL.",
    date: "08-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GROUP BY y HAVING",
    subtitle: "Agrupación de datos",
    description: "Agrupar resultados y aplicar condiciones a grupos.",
    date: "11-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Trabajo Grupo",
    subtitle: "Aplicación de consola",
    description: "Desarrollo colaborativo de una aplicación en Java.",
    date: "12-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Subconsultas SQL",
    subtitle: "Queries anidadas",
    description: "Uso de subconsultas dentro de otras consultas.",
    date: "13-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Índices en bases de datos",
    subtitle: "Optimización",
    description: "Creación de índices para mejorar rendimiento.",
    date: "14-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Transacciones SQL",
    subtitle: "ACID properties",
    description: "Uso de transacciones para garantizar integridad de datos.",
    date: "15-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Vistas en SQL",
    subtitle: "Consultas guardadas",
    description: "Creación y uso de vistas para simplificar consultas.",
    date: "18-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Procedimientos almacenados",
    subtitle: "Stored procedures",
    description: "Creación de procedimientos reutilizables en la base de datos.",
    date: "19-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Control Versiones",
    subtitle: "Git y GitHub",
    description: "Uso de repositorios, commits y ramas.",
    date: "20-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Ramas en Git",
    subtitle: "Branching",
    description: "Creación y fusión de ramas en repositorios.",
    date: "21-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Merge y conflictos",
    subtitle: "Resolución de conflictos",
    description: "Manejo de conflictos al fusionar ramas.",
    date: "22-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Pull requests",
    subtitle: "Revisión de código",
    description: "Uso de pull requests para integrar cambios.",
    date: "25-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GitHub Actions",
    subtitle: "CI/CD básico",
    description: "Automatización de pruebas y despliegues.",
    date: "26-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Gitflow workflow",
    subtitle: "Flujo de trabajo",
    description: "Implementación de estrategias de branching.",
    date: "27-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tags y releases",
    subtitle: "Versiones",
    description: "Creación de versiones estables del proyecto.",
    date: "28-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Bases Datos",
    subtitle: "SQL",
    description: "Prueba práctica de consultas y diseño de tablas.",
    date: "29-11-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Flexbox CSS",
    subtitle: "Layout flexible",
    description: "Diseño de layouts responsive con Flexbox.",
    date: "02-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Grid CSS",
    subtitle: "Layout en cuadrícula",
    description: "Uso de CSS Grid para layouts complejos.",
    date: "03-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Media queries",
    subtitle: "Diseño responsive",
    description: "Adaptación de estilos según tamaño de pantalla.",
    date: "04-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Bootstrap framework",
    subtitle: "CSS framework",
    description: "Uso de Bootstrap para desarrollo rápido.",
    date: "05-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JavaScript introducción",
    subtitle: "Sintaxis básica",
    description: "Primeros pasos con JavaScript en el navegador.",
    date: "06-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "DOM manipulation",
    subtitle: "Interacción con HTML",
    description: "Manipulación del DOM con JavaScript.",
    date: "09-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Proyecto Web",
    subtitle: "Web responsive",
    description: "Adaptación de la web a dispositivos móviles.",
    date: "10-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Eventos JavaScript",
    subtitle: "Event listeners",
    description: "Manejo de eventos del usuario en páginas web.",
    date: "11-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Promesas JavaScript",
    subtitle: "Asincronía",
    description: "Uso de promesas para operaciones asíncronas.",
    date: "12-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Async/Await",
    subtitle: "Sintaxis moderna",
    description: "Simplificación de código asíncrono.",
    date: "13-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Fetch API",
    subtitle: "Peticiones HTTP",
    description: "Realizar peticiones a APIs externas.",
    date: "16-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JSON en JavaScript",
    subtitle: "Formato de datos",
    description: "Trabajo con objetos JSON en JavaScript.",
    date: "17-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Notas Evaluación",
    subtitle: "Resultados",
    description: "Publicación de notas de la primera evaluación.",
    date: "18-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LocalStorage",
    subtitle: "Almacenamiento local",
    description: "Guardar datos en el navegador del usuario.",
    date: "19-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SessionStorage",
    subtitle: "Almacenamiento temporal",
    description: "Uso de almacenamiento de sesión en navegadores.",
    date: "20-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cookies JavaScript",
    subtitle: "Datos persistentes",
    description: "Creación y gestión de cookies.",
    date: "23-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Vacaciones Navidad",
    subtitle: "Descanso",
    description: "Periodo de vacaciones navideñas.",
    date: "24-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Año Nuevo",
    subtitle: "Celebración",
    description: "Inicio del nuevo año.",
    date: "01-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Segunda Evaluación",
    subtitle: "Nuevos contenidos",
    description: "Comienzo de nuevos temas y módulos.",
    date: "08-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "TypeScript introducción",
    subtitle: "JavaScript tipado",
    description: "Primeros pasos con TypeScript.",
    date: "09-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tipos en TypeScript",
    subtitle: "Type system",
    description: "Sistema de tipos estático en TypeScript.",
    date: "10-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Interfaces TypeScript",
    subtitle: "Contratos de objetos",
    description: "Definición de estructuras de datos con interfaces.",
    date: "13-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Generics TypeScript",
    subtitle: "Tipos genéricos",
    description: "Uso de generics para código reutilizable.",
    date: "14-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Introducción Android",
    subtitle: "Apps móviles",
    description: "Primer contacto con Android Studio.",
    date: "15-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "XML en Android",
    subtitle: "Diseño de layouts",
    description: "Creación de interfaces con XML.",
    date: "16-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Componentes Android",
    subtitle: "Views y ViewGroups",
    description: "Uso de componentes básicos de UI.",
    date: "17-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ConstraintLayout",
    subtitle: "Layout avanzado",
    description: "Diseño de interfaces con ConstraintLayout.",
    date: "20-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "RecyclerView",
    subtitle: "Listas eficientes",
    description: "Implementación de listas optimizadas en Android.",
    date: "21-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Intents Android",
    subtitle: "Navegación entre Activities",
    description: "Uso de Intents para navegación.",
    date: "22-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Fragments Android",
    subtitle: "UI modular",
    description: "Creación de interfaces modulares con Fragments.",
    date: "23-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SharedPreferences",
    subtitle: "Almacenamiento local",
    description: "Guardar preferencias del usuario en Android.",
    date: "24-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Práctica Android",
    subtitle: "Activities",
    description: "Creación de una app con varias pantallas.",
    date: "27-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SQLite en Android",
    subtitle: "Base de datos local",
    description: "Uso de SQLite para almacenamiento persistente.",
    date: "28-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Room Database",
    subtitle: "ORM Android",
    description: "Uso de Room para acceso a base de datos.",
    date: "29-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "MVVM Architecture",
    subtitle: "Patrón arquitectónico",
    description: "Implementación del patrón MVVM en Android.",
    date: "30-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LiveData y ViewModel",
    subtitle: "Arquitectura Android",
    description: "Gestión de datos con LiveData y ViewModel.",
    date: "31-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Coroutines Kotlin",
    subtitle: "Programación asíncrona",
    description: "Uso de coroutines para tareas en background.",
    date: "03-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retrofit Android",
    subtitle: "Cliente HTTP",
    description: "Consumo de APIs REST con Retrofit.",
    date: "04-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Marcas",
    subtitle: "XML",
    description: "Examen sobre XML, DTD y XSD.",
    date: "05-02-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Glide y Picasso",
    subtitle: "Carga de imágenes",
    description: "Uso de librerías para cargar imágenes en Android.",
    date: "06-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Material Design",
    subtitle: "Diseño Android",
    description: "Implementación de componentes Material Design.",
    date: "07-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Navigation Component",
    subtitle: "Navegación Android",
    description: "Uso del Navigation Component para navegación.",
    date: "10-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "WorkManager",
    subtitle: "Tareas en background",
    description: "Programación de tareas diferidas en Android.",
    date: "11-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Notifications Android",
    subtitle: "Notificaciones push",
    description: "Implementación de notificaciones en Android.",
    date: "12-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firebase introducción",
    subtitle: "Backend as a service",
    description: "Configuración inicial de Firebase en Android.",
    date: "13-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Proyecto Bases Datos",
    subtitle: "CRUD",
    description: "Implementación de operaciones CRUD completas.",
    date: "14-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Firebase Authentication",
    subtitle: "Autenticación usuarios",
    description: "Implementación de login con Firebase.",
    date: "17-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firestore Database",
    subtitle: "Base de datos NoSQL",
    description: "Uso de Firestore para almacenar datos.",
    date: "18-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Firebase Storage",
    subtitle: "Almacenamiento de archivos",
    description: "Subida y descarga de archivos con Firebase Storage.",
    date: "19-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firebase Cloud Messaging",
    subtitle: "Notificaciones push",
    description: "Envío de notificaciones push con FCM.",
    date: "20-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Testing unitario",
    subtitle: "JUnit",
    description: "Creación de tests unitarios con JUnit.",
    date: "21-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Trabajo Acceso Datos",
    subtitle: "Ficheros",
    description: "Lectura y escritura de ficheros en Java.",
    date: "24-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Testing instrumentado",
    subtitle: "Espresso",
    description: "Tests de UI con Espresso en Android.",
    date: "25-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Mocking con Mockito",
    subtitle: "Tests con mocks",
    description: "Uso de Mockito para crear mocks en tests.",
    date: "26-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Code coverage",
    subtitle: "Cobertura de código",
    description: "Medición de cobertura de tests.",
    date: "27-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Continuous Integration",
    subtitle: "CI/CD pipelines",
    description: "Configuración de pipelines de integración continua.",
    date: "28-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Gradle build system",
    subtitle: "Automatización build",
    description: "Configuración avanzada de Gradle.",
    date: "03-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ProGuard y R8",
    subtitle: "Ofuscación de código",
    description: "Optimización y ofuscación de apps Android.",
    date: "04-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "App signing",
    subtitle: "Firma de aplicaciones",
    description: "Generación de keystore y firma de APK.",
    date: "05-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Play Store publishing",
    subtitle: "Publicación apps",
    description: "Pasos para publicar app en Google Play Store.",
    date: "06-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Examen Android",
    subtitle: "Evaluación práctica",
    description: "Desarrollo de una app funcional durante el examen.",
    date: "07-03-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "React Native introducción",
    subtitle: "Apps multiplataforma",
    description: "Primeros pasos con React Native.",
    date: "10-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Componentes React Native",
    subtitle: "View, Text, Image",
    description: "Uso de componentes básicos de React Native.",
    date: "11-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Estado y Props",
    subtitle: "Manejo de datos",
    description: "Gestión de estado y props en React Native.",
    date: "12-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Hooks React",
    subtitle: "useState y useEffect",
    description: "Uso de hooks en componentes funcionales.",
    date: "13-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "React Navigation",
    subtitle: "Navegación entre pantallas",
    description: "Implementación de navegación en React Native.",
    date: "14-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Final",
    subtitle: "Aplicación completa",
    description: "Inicio del proyecto integrador de todos los módulos.",
    date: "17-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "FlatList y SectionList",
    subtitle: "Listas optimizadas",
    description: "Renderizado eficiente de listas en React Native.",
    date: "18-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AsyncStorage",
    subtitle: "Almacenamiento local",
    description: "Guardar datos localmente en React Native.",
    date: "19-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Axios React Native",
    subtitle: "Cliente HTTP",
    description: "Consumo de APIs con Axios.",
    date: "20-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Context API",
    subtitle: "Estado global",
    description: "Manejo de estado global con Context.",
    date: "21-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Redux introducción",
    subtitle: "State management",
    description: "Gestión de estado con Redux.",
    date: "24-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Redux Toolkit",
    subtitle: "Redux moderno",
    description: "Uso de Redux Toolkit para simplificar Redux.",
    date: "25-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Styled Components",
    subtitle: "CSS en JS",
    description: "Estilizado de componentes con Styled Components.",
    date: "26-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Animaciones React Native",
    subtitle: "Animated API",
    description: "Creación de animaciones fluidas.",
    date: "27-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Gestos táctiles",
    subtitle: "PanResponder",
    description: "Manejo de gestos del usuario.",
    date: "28-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cámara y galería",
    subtitle: "Acceso multimedia",
    description: "Uso de cámara y acceso a galería de fotos.",
    date: "31-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Revisión Proyecto",
    subtitle: "Correcciones",
    description: "Mejoras y correcciones del proyecto final.",
    date: "02-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Geolocalización",
    subtitle: "GPS y mapas",
    description: "Uso de geolocalización en apps móviles.",
    date: "03-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Push Notifications",
    subtitle: "Notificaciones remotas",
    description: "Implementación de notificaciones push.",
    date: "04-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Deep linking",
    subtitle: "Enlaces profundos",
    description: "Navegación a pantallas específicas desde enlaces.",
    date: "07-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Biometría",
    subtitle: "Touch ID y Face ID",
    description: "Autenticación biométrica en apps.",
    date: "08-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Seguridad en apps",
    subtitle: "Best practices",
    description: "Prácticas de seguridad en desarrollo móvil.",
    date: "09-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Optimización rendimiento",
    subtitle: "Performance tuning",
    description: "Técnicas para mejorar rendimiento de apps.",
    date: "10-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Memory leaks",
    subtitle: "Gestión de memoria",
    description: "Detección y corrección de fugas de memoria.",
    date: "11-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Crashlytics",
    subtitle: "Monitoreo de errores",
    description: "Implementación de herramientas de monitoreo.",
    date: "14-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Analytics",
    subtitle: "Seguimiento de usuarios",
    description: "Implementación de analytics en apps.",
    date: "15-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "A/B Testing",
    subtitle: "Experimentación",
    description: "Pruebas A/B para optimizar experiencia.",
    date: "16-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "App Store Optimization",
    subtitle: "ASO",
    description: "Optimización para tiendas de aplicaciones.",
    date: "17-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Monetización apps",
    subtitle: "Modelos de negocio",
    description: "Estrategias de monetización de aplicaciones.",
    date: "18-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Entrega Final",
    subtitle: "Proyecto DAM",
    description: "Entrega definitiva del proyecto final.",
    date: "21-04-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "In-App Purchases",
    subtitle: "Compras integradas",
    description: "Implementación de compras dentro de la app.",
    date: "22-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Subscripciones",
    subtitle: "Modelo suscripción",
    description: "Implementación de sistema de suscripciones.",
    date: "23-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AdMob",
    subtitle: "Publicidad móvil",
    description: "Integración de anuncios con AdMob.",
    date: "24-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GDPR compliance",
    subtitle: "Protección datos",
    description: "Cumplimiento de regulaciones de privacidad.",
    date: "25-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Accesibilidad apps",
    subtitle: "Inclusión",
    description: "Diseño de apps accesibles para todos.",
    date: "28-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Internacionalización",
    subtitle: "i18n",
    description: "Soporte de múltiples idiomas en apps.",
    date: "29-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Localización",
    subtitle: "l10n",
    description: "Adaptación de apps a diferentes regiones.",
    date: "30-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Dark mode",
    subtitle: "Modo oscuro",
    description: "Implementación de tema oscuro en apps.",
    date: "02-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Adaptive layouts",
    subtitle: "Diseño adaptativo",
    description: "Interfaces que se adaptan a diferentes tamaños.",
    date: "05-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Presentación Proyecto",
    subtitle: "Defensa",
    description: "Exposición del proyecto delante del profesorado.",
    date: "06-05-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "WebView Android",
    subtitle: "Contenido web",
    description: "Integración de contenido web en apps nativas.",
    date: "07-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Hybrid apps",
    subtitle: "Apps híbridas",
    description: "Desarrollo de aplicaciones híbridas.",
    date: "08-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "PWA introducción",
    subtitle: "Progressive Web Apps",
    description: "Creación de Progressive Web Apps.",
    date: "09-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Service Workers",
    subtitle: "Funcionamiento offline",
    description: "Implementación de funcionalidad offline.",
    date: "12-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "App manifest",
    subtitle: "Configuración PWA",
    description: "Configuración de manifest para PWA.",
    date: "13-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cache strategies",
    subtitle: "Estrategias de caché",
    description: "Diferentes estrategias de caché en PWA.",
    date: "14-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Background sync",
    subtitle: "Sincronización background",
    description: "Sincronización de datos en segundo plano.",
    date: "15-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Web App Install",
    subtitle: "Instalación PWA",
    description: "Prompts de instalación de PWA.",
    date: "16-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Webpack configuración",
    subtitle: "Module bundler",
    description: "Configuración avanzada de Webpack.",
    date: "19-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Babel transpiler",
    subtitle: "JavaScript moderno",
    description: "Uso de Babel para compatibilidad.",
    date: "20-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ESLint y Prettier",
    subtitle: "Code quality",
    description: "Herramientas para mantener calidad de código.",
    date: "21-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Husky y hooks",
    subtitle: "Git hooks",
    description: "Automatización con hooks de Git.",
    date: "22-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Code review",
    subtitle: "Revisión de código",
    description: "Mejores prácticas para code review.",
    date: "23-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Pair programming",
    subtitle: "Programación en pareja",
    description: "Técnicas de pair programming.",
    date: "26-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Agile metodologías",
    subtitle: "Scrum y Kanban",
    description: "Introducción a metodologías ágiles.",
    date: "27-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Sprint planning",
    subtitle: "Planificación Scrum",
    description: "Cómo planificar sprints efectivamente.",
    date: "28-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Daily standups",
    subtitle: "Reuniones diarias",
    description: "Organización de daily standups.",
    date: "29-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retrospectivas",
    subtitle: "Mejora continua",
    description: "Cómo realizar retrospectivas efectivas.",
    date: "30-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "User stories",
    subtitle: "Historias de usuario",
    description: "Redacción de user stories efectivas.",
    date: "02-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Estimation técnicas",
    subtitle: "Planning poker",
    description: "Técnicas de estimación en equipos.",
    date: "03-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Velocity tracking",
    subtitle: "Seguimiento velocidad",
    description: "Medición de velocidad del equipo.",
    date: "04-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Burndown charts",
    subtitle: "Gráficos de progreso",
    description: "Uso de burndown charts en Scrum.",
    date: "05-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Technical debt",
    subtitle: "Deuda técnica",
    description: "Gestión de deuda técnica en proyectos.",
    date: "06-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Refactoring",
    subtitle: "Mejora de código",
    description: "Técnicas de refactoring de código.",
    date: "09-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Design patterns",
    subtitle: "Patrones de diseño",
    description: "Patrones de diseño comunes en desarrollo.",
    date: "10-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SOLID principles",
    subtitle: "Principios SOLID",
    description: "Aplicación de principios SOLID en código.",
    date: "11-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Clean code",
    subtitle: "Código limpio",
    description: "Prácticas para escribir código limpio.",
    date: "12-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Documentation",
    subtitle: "Documentación técnica",
    description: "Cómo documentar proyectos efectivamente.",
    date: "13-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API documentation",
    subtitle: "Swagger y OpenAPI",
    description: "Documentación de APIs con herramientas.",
    date: "16-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "README best practices",
    subtitle: "Archivos README",
    description: "Cómo escribir buenos archivos README.",
    date: "17-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Logging y monitoring",
    subtitle: "Observabilidad",
    description: "Implementación de logging y monitoring.",
    date: "18-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Error handling",
    subtitle: "Manejo de errores",
    description: "Estrategias de manejo de errores.",
    date: "19-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Fin Curso",
    subtitle: "DAM 1º",
    description: "Finalización del curso académico.",
    date: "20-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ceremonia graduación",
    subtitle: "Entrega diplomas",
    description: "Ceremonia de graduación del curso.",
    date: "23-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Portfolio development",
    subtitle: "Portafolio profesional",
    description: "Creación de portafolio de proyectos.",
    date: "24-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CV técnico",
    subtitle: "Curriculum vitae",
    description: "Elaboración de CV técnico para desarrolladores.",
    date: "25-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LinkedIn optimization",
    subtitle: "Perfil profesional",
    description: "Optimización de perfil de LinkedIn.",
    date: "26-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GitHub profile",
    subtitle: "Perfil GitHub",
    description: "Mejora de perfil de GitHub para empleabilidad.",
    date: "27-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Technical interviews",
    subtitle: "Entrevistas técnicas",
    description: "Preparación para entrevistas técnicas.",
    date: "30-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Coding challenges",
    subtitle: "Desafíos de código",
    description: "Práctica con desafíos de programación.",
    date: "01-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Algorithm practice",
    subtitle: "Algoritmos",
    description: "Práctica de algoritmos comunes.",
    date: "02-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Data structures review",
    subtitle: "Estructuras de datos",
    description: "Repaso de estructuras de datos fundamentales.",
    date: "03-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "System design",
    subtitle: "Diseño de sistemas",
    description: "Introducción al diseño de sistemas escalables.",
    date: "04-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Behavioral interviews",
    subtitle: "Entrevistas conductuales",
    description: "Preparación para preguntas conductuales.",
    date: "07-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Networking events",
    subtitle: "Eventos de networking",
    description: "Asistencia a eventos profesionales.",
    date: "08-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tech meetups",
    subtitle: "Encuentros tecnológicos",
    description: "Participación en meetups locales.",
    date: "09-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Open source contributions",
    subtitle: "Contribuciones OSS",
    description: "Cómo contribuir a proyectos open source.",
    date: "10-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Hackathons",
    subtitle: "Maratones de programación",
    description: "Participación en hackathons.",
    date: "11-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Side projects",
    subtitle: "Proyectos personales",
    description: "Desarrollo de proyectos personales.",
    date: "14-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Blog técnico",
    subtitle: "Escritura técnica",
    description: "Inicio de blog técnico personal.",
    date: "15-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tech talks",
    subtitle: "Charlas técnicas",
    description: "Preparación de charlas técnicas.",
    date: "16-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Mentorship",
    subtitle: "Mentoría",
    description: "Programas de mentoría para principiantes.",
    date: "17-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Community building",
    subtitle: "Construcción comunidad",
    description: "Participación en comunidades tech.",
    date: "18-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Continuous learning",
    subtitle: "Aprendizaje continuo",
    description: "Estrategias para seguir aprendiendo.",
    date: "21-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Online courses",
    subtitle: "Cursos online",
    description: "Plataformas de aprendizaje recomendadas.",
    date: "22-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tech podcasts",
    subtitle: "Podcasts tecnológicos",
    description: "Podcasts recomendados para desarrolladores.",
    date: "23-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tech books",
    subtitle: "Libros técnicos",
    description: "Libros imprescindibles para desarrolladores.",
    date: "24-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Certifications",
    subtitle: "Certificaciones",
    description: "Certificaciones relevantes para la carrera.",
    date: "25-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Specializations",
    subtitle: "Especializaciones",
    description: "Áreas de especialización en desarrollo.",
    date: "28-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Backend development",
    subtitle: "Desarrollo backend",
    description: "Profundización en desarrollo backend.",
    date: "29-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Frontend development",
    subtitle: "Desarrollo frontend",
    description: "Especialización en desarrollo frontend.",
    date: "30-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Full stack development",
    subtitle: "Desarrollo full stack",
    description: "Camino del desarrollador full stack.",
    date: "31-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Mobile development",
    subtitle: "Desarrollo móvil",
    description: "Especialización en desarrollo móvil.",
    date: "01-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "DevOps engineering",
    subtitle: "Ingeniería DevOps",
    description: "Introducción a la ingeniería DevOps.",
    date: "04-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cloud computing",
    subtitle: "Computación en nube",
    description: "Fundamentos de cloud computing.",
    date: "05-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AWS introducción",
    subtitle: "Amazon Web Services",
    description: "Primeros pasos con AWS.",
    date: "06-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Azure introducción",
    subtitle: "Microsoft Azure",
    description: "Fundamentos de Azure.",
    date: "07-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Google Cloud Platform",
    subtitle: "GCP",
    description: "Introducción a Google Cloud Platform.",
    date: "08-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Containerization",
    subtitle: "Docker",
    description: "Uso de contenedores con Docker.",
    date: "11-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Kubernetes",
    subtitle: "Orquestación",
    description: "Orquestación de contenedores con Kubernetes.",
    date: "12-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Microservices architecture",
    subtitle: "Arquitectura microservicios",
    description: "Diseño de arquitecturas de microservicios.",
    date: "13-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Serverless computing",
    subtitle: "Computación sin servidor",
    description: "Desarrollo con arquitectura serverless.",
    date: "14-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GraphQL",
    subtitle: "Query language",
    description: "Uso de GraphQL para APIs.",
    date: "15-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "gRPC",
    subtitle: "RPC framework",
    description: "Comunicación entre servicios con gRPC.",
    date: "18-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "WebSockets",
    subtitle: "Comunicación bidireccional",
    description: "Implementación de WebSockets.",
    date: "19-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Real-time applications",
    subtitle: "Apps en tiempo real",
    description: "Desarrollo de aplicaciones en tiempo real.",
    date: "20-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Message queues",
    subtitle: "Colas de mensajes",
    description: "Uso de message queues para desacoplamiento.",
    date: "21-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "RabbitMQ",
    subtitle: "Message broker",
    description: "Implementación de RabbitMQ.",
    date: "22-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Redis",
    subtitle: "In-memory database",
    description: "Uso de Redis para caché y más.",
    date: "25-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "MongoDB",
    subtitle: "NoSQL database",
    description: "Trabajo con MongoDB.",
    date: "26-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "PostgreSQL advanced",
    subtitle: "Base de datos relacional",
    description: "Características avanzadas de PostgreSQL.",
    date: "27-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Database optimization",
    subtitle: "Optimización BD",
    description: "Técnicas de optimización de bases de datos.",
    date: "28-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Database scaling",
    subtitle: "Escalabilidad BD",
    description: "Estrategias de escalado de bases de datos.",
    date: "29-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Sharding",
    subtitle: "Particionamiento horizontal",
    description: "Implementación de sharding en bases de datos.",
    date: "01-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Replication",
    subtitle: "Replicación de datos",
    description: "Configuración de replicación de bases de datos.",
    date: "02-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Backup strategies",
    subtitle: "Estrategias de backup",
    description: "Implementación de backups automáticos.",
    date: "03-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Disaster recovery",
    subtitle: "Recuperación desastres",
    description: "Planes de recuperación ante desastres.",
    date: "04-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "High availability",
    subtitle: "Alta disponibilidad",
    description: "Diseño de sistemas de alta disponibilidad.",
    date: "05-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Load balancing",
    subtitle: "Balanceo de carga",
    description: "Implementación de balanceadores de carga.",
    date: "08-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Caching strategies",
    subtitle: "Estrategias de caché",
    description: "Diferentes niveles y estrategias de caché.",
    date: "09-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "CDN usage",
    subtitle: "Content Delivery Network",
    description: "Uso de CDN para mejorar rendimiento.",
    date: "10-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Performance optimization",
    subtitle: "Optimización rendimiento",
    description: "Técnicas de optimización de rendimiento web.",
    date: "11-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Profiling tools",
    subtitle: "Herramientas profiling",
    description: "Uso de herramientas de profiling.",
    date: "12-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Metrics and KPIs",
    subtitle: "Métricas e indicadores",
    description: "Definición de métricas y KPIs importantes.",
    date: "15-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SLA y SLO",
    subtitle: "Service Level Agreements",
    description: "Definición de SLA y SLO en servicios.",
    date: "16-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Incident management",
    subtitle: "Gestión de incidentes",
    description: "Procesos de gestión de incidentes.",
    date: "17-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Postmortems",
    subtitle: "Análisis post-incidente",
    description: "Cómo realizar postmortems efectivos.",
    date: "18-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "On-call rotation",
    subtitle: "Guardias",
    description: "Organización de guardias de soporte.",
    date: "19-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Runbooks",
    subtitle: "Documentación operacional",
    description: "Creación de runbooks para operaciones.",
    date: "22-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Automation",
    subtitle: "Automatización",
    description: "Automatización de tareas operacionales.",
    date: "23-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Infrastructure as Code",
    subtitle: "IaC",
    description: "Gestión de infraestructura como código.",
    date: "24-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Terraform",
    subtitle: "Provisionamiento",
    description: "Uso de Terraform para provisionar infraestructura.",
    date: "25-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ansible",
    subtitle: "Configuration management",
    description: "Gestión de configuración con Ansible.",
    date: "26-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CI/CD pipelines",
    subtitle: "Integración continua",
    description: "Diseño de pipelines CI/CD efectivos.",
    date: "29-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Jenkins",
    subtitle: "Automation server",
    description: "Uso de Jenkins para CI/CD.",
    date: "30-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GitLab CI",
    subtitle: "CI/CD integrado",
    description: "Implementación de CI/CD con GitLab.",
    date: "01-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GitHub Actions advanced",
    subtitle: "Workflows complejos",
    description: "Workflows avanzados con GitHub Actions.",
    date: "02-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Feature flags",
    subtitle: "Feature toggles",
    description: "Implementación de feature flags.",
    date: "03-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Blue-green deployment",
    subtitle: "Estrategia despliegue",
    description: "Implementación de despliegues blue-green.",
    date: "06-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Canary releases",
    subtitle: "Despliegues canary",
    description: "Estrategia de despliegues canary.",
    date: "07-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Rolling deployments",
    subtitle: "Despliegues progresivos",
    description: "Implementación de rolling deployments.",
    date: "08-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Rollback strategies",
    subtitle: "Estrategias rollback",
    description: "Planificación de rollbacks automáticos.",
    date: "09-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Security best practices",
    subtitle: "Mejores prácticas seguridad",
    description: "Prácticas de seguridad en desarrollo.",
    date: "10-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "OWASP Top 10",
    subtitle: "Vulnerabilidades comunes",
    description: "Las 10 vulnerabilidades más comunes.",
    date: "13-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SQL injection prevention",
    subtitle: "Prevención inyección SQL",
    description: "Técnicas para prevenir inyección SQL.",
    date: "14-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "XSS prevention",
    subtitle: "Prevención Cross-Site Scripting",
    description: "Protección contra ataques XSS.",
    date: "15-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "CSRF protection",
    subtitle: "Protección CSRF",
    description: "Implementación de protección CSRF.",
    date: "16-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Authentication mechanisms",
    subtitle: "Mecanismos autenticación",
    description: "Diferentes mecanismos de autenticación.",
    date: "17-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "OAuth 2.0",
    subtitle: "Protocolo autorización",
    description: "Implementación de OAuth 2.0.",
    date: "20-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JWT tokens",
    subtitle: "JSON Web Tokens",
    description: "Uso de JWT para autenticación.",
    date: "21-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Session management",
    subtitle: "Gestión de sesiones",
    description: "Manejo seguro de sesiones de usuario.",
    date: "22-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Password hashing",
    subtitle: "Hash de contraseñas",
    description: "Almacenamiento seguro de contraseñas.",
    date: "23-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Two-factor authentication",
    subtitle: "Autenticación dos factores",
    description: "Implementación de 2FA.",
    date: "24-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Encryption",
    subtitle: "Cifrado de datos",
    description: "Técnicas de cifrado de datos.",
    date: "27-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "HTTPS y TLS",
    subtitle: "Comunicación segura",
    description: "Configuración de HTTPS y certificados TLS.",
    date: "28-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Security headers",
    subtitle: "Cabeceras de seguridad",
    description: "Configuración de security headers HTTP.",
    date: "29-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Content Security Policy",
    subtitle: "CSP",
    description: "Implementación de Content Security Policy.",
    date: "30-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Rate limiting",
    subtitle: "Limitación de peticiones",
    description: "Implementación de rate limiting en APIs.",
    date: "31-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "API security",
    subtitle: "Seguridad en APIs",
    description: "Mejores prácticas de seguridad para APIs.",
    date: "03-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API versioning",
    subtitle: "Versionado de APIs",
    description: "Estrategias de versionado de APIs.",
    date: "04-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "API documentation standards",
    subtitle: "Estándares documentación",
    description: "Estándares para documentar APIs.",
    date: "05-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API testing",
    subtitle: "Testing de APIs",
    description: "Herramientas y técnicas para testear APIs.",
    date: "06-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Postman advanced",
    subtitle: "Testing API avanzado",
    description: "Uso avanzado de Postman para testing.",
    date: "07-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API mocking",
    subtitle: "Mock de APIs",
    description: "Creación de mocks para desarrollo y testing.",
    date: "10-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Contract testing",
    subtitle: "Testing de contratos",
    description: "Implementación de contract testing.",
    date: "11-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Load testing",
    subtitle: "Pruebas de carga",
    description: "Herramientas para pruebas de carga.",
    date: "12-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Stress testing",
    subtitle: "Pruebas de estrés",
    description: "Identificación de límites del sistema.",
    date: "13-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Penetration testing",
    subtitle: "Pruebas de penetración",
    description: "Introducción a pen testing.",
    date: "14-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Security audits",
    subtitle: "Auditorías de seguridad",
    description: "Realización de auditorías de seguridad.",
    date: "17-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Compliance standards",
    subtitle: "Estándares de cumplimiento",
    description: "Comprensión de estándares como ISO 27001.",
    date: "18-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Data protection",
    subtitle: "Protección de datos",
    description: "Cumplimiento de normativas de protección de datos.",
    date: "19-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Privacy by design",
    subtitle: "Privacidad por diseño",
    description: "Principios de privacy by design.",
    date: "20-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ethical hacking",
    subtitle: "Hacking ético",
    description: "Fundamentos de hacking ético.",
    date: "21-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Bug bounty programs",
    subtitle: "Programas recompensas",
    description: "Participación en programas de bug bounty.",
    date: "24-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Vulnerability disclosure",
    subtitle: "Divulgación vulnerabilidades",
    description: "Proceso de divulgación responsable.",
    date: "25-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Secure coding practices",
    subtitle: "Código seguro",
    description: "Prácticas de codificación segura.",
    date: "26-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Code signing",
    subtitle: "Firma de código",
    description: "Importancia y proceso de firma de código.",
    date: "27-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Supply chain security",
    subtitle: "Seguridad cadena suministro",
    description: "Seguridad en dependencias y bibliotecas.",
    date: "28-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Dependency scanning",
    subtitle: "Escaneo dependencias",
    description: "Herramientas para escanear vulnerabilidades.",
    date: "01-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Static code analysis",
    subtitle: "Análisis estático",
    description: "Herramientas de análisis estático de código.",
    date: "02-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Dynamic code analysis",
    subtitle: "Análisis dinámico",
    description: "Técnicas de análisis dinámico de código.",
    date: "03-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Threat modeling",
    subtitle: "Modelado de amenazas",
    description: "Identificación y mitigación de amenazas.",
    date: "04-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Risk assessment",
    subtitle: "Evaluación de riesgos",
    description: "Metodologías de evaluación de riesgos.",
    date: "05-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Security awareness",
    subtitle: "Concienciación seguridad",
    description: "Importancia de la concienciación en seguridad.",
    date: "08-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Phishing awareness",
    subtitle: "Prevención phishing",
    description: "Identificación y prevención de phishing.",
    date: "09-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Social engineering",
    subtitle: "Ingeniería social",
    description: "Comprensión de ataques de ingeniería social.",
    date: "10-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Incident response plan",
    subtitle: "Plan respuesta incidentes",
    description: "Creación de plan de respuesta a incidentes.",
    date: "11-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Business continuity",
    subtitle: "Continuidad del negocio",
    description: "Planificación de continuidad del negocio.",
    date: "12-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Disaster recovery drills",
    subtitle: "Simulacros recuperación",
    description: "Realización de simulacros de recuperación.",
    date: "15-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Crisis communication",
    subtitle: "Comunicación crisis",
    description: "Estrategias de comunicación en crisis.",
    date: "16-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Stakeholder management",
    subtitle: "Gestión stakeholders",
    description: "Manejo de relaciones con stakeholders.",
    date: "17-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Project management basics",
    subtitle: "Fundamentos gestión proyectos",
    description: "Principios básicos de gestión de proyectos.",
    date: "18-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Agile at scale",
    subtitle: "Agile escalado",
    description: "Frameworks ágiles para grandes organizaciones.",
    date: "19-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SAFe framework",
    subtitle: "Scaled Agile Framework",
    description: "Introducción al framework SAFe.",
    date: "22-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LeSS framework",
    subtitle: "Large Scale Scrum",
    description: "Aplicación de Scrum a gran escala.",
    date: "23-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Nexus framework",
    subtitle: "Scrum escalado",
    description: "Framework Nexus para equipos Scrum.",
    date: "24-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Product ownership",
    subtitle: "Rol Product Owner",
    description: "Responsabilidades del Product Owner.",
    date: "26-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Product roadmap",
    subtitle: "Hoja de ruta producto",
    description: "Creación de roadmaps de producto.",
    date: "29-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Feature prioritization",
    subtitle: "Priorización features",
    description: "Técnicas de priorización de características.",
    date: "30-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "User research",
    subtitle: "Investigación usuarios",
    description: "Métodos de investigación de usuarios.",
    date: "31-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "User personas",
    subtitle: "Personas de usuario",
    description: "Creación de personas efectivas.",
    date: "02-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Customer journey mapping",
    subtitle: "Mapeo viaje cliente",
    description: "Técnicas de customer journey mapping.",
    date: "05-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "UX design basics",
    subtitle: "Fundamentos UX",
    description: "Principios básicos de diseño UX.",
    date: "06-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "UI design principles",
    subtitle: "Principios diseño UI",
    description: "Principios fundamentales de diseño de interfaces.",
    date: "07-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Design systems",
    subtitle: "Sistemas de diseño",
    description: "Creación y mantenimiento de design systems.",
    date: "08-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Wireframing",
    subtitle: "Prototipado básico",
    description: "Técnicas de wireframing para interfaces.",
    date: "09-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Prototyping",
    subtitle: "Creación prototipos",
    description: "Herramientas y técnicas de prototipado.",
    date: "12-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Usability testing",
    subtitle: "Pruebas usabilidad",
    description: "Realización de pruebas de usabilidad.",
    date: "13-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "A/B testing design",
    subtitle: "Testing diseño",
    description: "Pruebas A/B para decisiones de diseño.",
    date: "14-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Conversion optimization",
    subtitle: "Optimización conversión",
    description: "Técnicas de optimización de conversión.",
    date: "15-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Growth hacking",
    subtitle: "Crecimiento rápido",
    description: "Estrategias de growth hacking.",
    date: "16-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Viral loops",
    subtitle: "Crecimiento viral",
    description: "Diseño de mecanismos de crecimiento viral.",
    date: "19-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retention strategies",
    subtitle: "Estrategias retención",
    description: "Técnicas para retener usuarios.",
    date: "20-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Churn analysis",
    subtitle: "Análisis abandono",
    description: "Análisis y reducción de churn.",
    date: "21-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Customer feedback loops",
    subtitle: "Feedback clientes",
    description: "Establecimiento de ciclos de feedback.",
    date: "22-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Net Promoter Score",
    subtitle: "NPS",
    description: "Medición y mejora del NPS.",
    date: "23-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Customer satisfaction",
    subtitle: "Satisfacción cliente",
    description: "Medición de satisfacción del cliente.",
    date: "26-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Support systems",
    subtitle: "Sistemas de soporte",
    description: "Implementación de sistemas de soporte.",
    date: "27-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Chatbots",
    subtitle: "Asistentes automáticos",
    description: "Desarrollo de chatbots para soporte.",
    date: "28-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI and Machine Learning intro",
    subtitle: "IA y ML",
    description: "Introducción a IA y Machine Learning.",
    date: "29-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "ML algorithms",
    subtitle: "Algoritmos ML",
    description: "Algoritmos básicos de Machine Learning.",
    date: "30-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Neural networks",
    subtitle: "Redes neuronales",
    description: "Fundamentos de redes neuronales.",
    date: "02-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Deep learning",
    subtitle: "Aprendizaje profundo",
    description: "Introducción al deep learning.",
    date: "03-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Natural Language Processing",
    subtitle: "Procesamiento lenguaje",
    description: "Fundamentos de NLP.",
    date: "04-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Computer Vision",
    subtitle: "Visión por computador",
    description: "Introducción a Computer Vision.",
    date: "05-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI ethics",
    subtitle: "Ética en IA",
    description: "Consideraciones éticas en IA.",
    date: "06-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Bias in AI",
    subtitle: "Sesgos en IA",
    description: "Identificación y mitigación de sesgos.",
    date: "09-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI explainability",
    subtitle: "IA explicable",
    description: "Importancia de la explicabilidad en IA.",
    date: "10-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AI governance",
    subtitle: "Gobernanza IA",
    description: "Frameworks de gobernanza para IA.",
    date: "11-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Blockchain basics",
    subtitle: "Fundamentos blockchain",
    description: "Introducción a tecnología blockchain.",
    date: "12-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Smart contracts",
    subtitle: "Contratos inteligentes",
    description: "Desarrollo de smart contracts.",
    date: "13-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Web3 introduction",
    subtitle: "Web descentralizada",
    description: "Fundamentos de Web3.",
    date: "16-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Emerging technologies",
    subtitle: "Tecnologías emergentes",
    description: "Panorama de tecnologías emergentes.",
    date: "17-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Future of development",
    subtitle: "Futuro del desarrollo",
    description: "Tendencias futuras en desarrollo de software.",
    date: "18-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Career planning",
    subtitle: "Planificación carrera",
    description: "Estrategias de planificación de carrera.",
    date: "19-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Lifelong learning",
    subtitle: "Aprendizaje permanente",
    description: "Importancia del aprendizaje continuo.",
    date: "20-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Inicio curso DAM",
    subtitle: "Presentación del ciclo",
    description: "Comienzo del primer curso de Desarrollo de Aplicaciones Multiplataforma.",
    date: "09-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Instalación entorno",
    subtitle: "Configuración inicial",
    description: "Instalación de herramientas necesarias para el desarrollo.",
    date: "10-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Introducción Java",
    subtitle: "Sintaxis básica",
    description: "Primeros pasos con el lenguaje Java y su sintaxis.",
    date: "11-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Variables y tipos",
    subtitle: "Tipos de datos",
    description: "Estudio de variables primitivas y tipos de referencia en Java.",
    date: "12-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Operadores Java",
    subtitle: "Operadores lógicos",
    description: "Uso de operadores aritméticos, lógicos y relacionales.",
    date: "13-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Estructuras condicionales",
    subtitle: "If-else y switch",
    description: "Implementación de estructuras de decisión en programas.",
    date: "16-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Bucles en Java",
    subtitle: "For, while, do-while",
    description: "Uso de estructuras iterativas para repetir código.",
    date: "17-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Programación",
    subtitle: "Java básico",
    description: "Desarrollo del primer programa en Java utilizando estructuras básicas.",
    date: "18-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Arrays en Java",
    subtitle: "Colecciones básicas",
    description: "Declaración, inicialización y uso de arrays unidimensionales.",
    date: "19-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Arrays multidimensionales",
    subtitle: "Matrices",
    description: "Trabajo con arrays de dos o más dimensiones.",
    date: "20-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Métodos en Java",
    subtitle: "Funciones",
    description: "Creación y uso de métodos para modularizar código.",
    date: "23-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Sobrecarga de métodos",
    subtitle: "Polimorfismo básico",
    description: "Definición de múltiples métodos con el mismo nombre.",
    date: "24-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entornos Desarrollo",
    subtitle: "Uso de IDEs",
    description: "Aprendizaje del uso de IntelliJ y Visual Studio Code.",
    date: "25-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Depuración de código",
    subtitle: "Debugging",
    description: "Técnicas de depuración y detección de errores.",
    date: "26-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Programación orientada a objetos",
    subtitle: "POO introducción",
    description: "Conceptos básicos de la programación orientada a objetos.",
    date: "27-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Clases y objetos",
    subtitle: "Instancias",
    description: "Definición de clases y creación de objetos en Java.",
    date: "30-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Constructores",
    subtitle: "Inicialización de objetos",
    description: "Uso de constructores para inicializar objetos.",
    date: "01-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Práctica Bases Datos",
    subtitle: "Modelo relacional",
    description: "Diseño de una base de datos relacional y normalización.",
    date: "02-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Encapsulación",
    subtitle: "Modificadores de acceso",
    description: "Uso de public, private y protected en Java.",
    date: "03-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Getters y Setters",
    subtitle: "Acceso controlado",
    description: "Implementación de métodos de acceso a atributos privados.",
    date: "04-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Herencia en Java",
    subtitle: "Relaciones entre clases",
    description: "Uso de herencia para reutilizar código.",
    date: "07-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Polimorfismo",
    subtitle: "Override y overload",
    description: "Implementación de polimorfismo en Java.",
    date: "08-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entrega UML",
    subtitle: "Diagramas",
    description: "Entrega de diagramas de clases y casos de uso.",
    date: "09-10-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Clases abstractas",
    subtitle: "Abstracción",
    description: "Definición y uso de clases abstractas.",
    date: "10-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Interfaces en Java",
    subtitle: "Contratos de métodos",
    description: "Implementación de interfaces para definir comportamientos.",
    date: "11-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Collections Framework",
    subtitle: "List, Set, Map",
    description: "Uso de colecciones en Java para almacenar datos.",
    date: "14-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "ArrayList y LinkedList",
    subtitle: "Listas dinámicas",
    description: "Diferencias y uso de ArrayList y LinkedList.",
    date: "15-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "HashMap y TreeMap",
    subtitle: "Mapas clave-valor",
    description: "Almacenamiento de datos en estructuras de mapas.",
    date: "16-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "HashSet y TreeSet",
    subtitle: "Conjuntos únicos",
    description: "Uso de sets para almacenar elementos sin duplicados.",
    date: "17-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Programación",
    subtitle: "Evaluación teórica",
    description: "Examen sobre variables, condicionales y bucles.",
    date: "18-10-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Manejo de excepciones",
    subtitle: "Try-catch-finally",
    description: "Gestión de errores en tiempo de ejecución.",
    date: "21-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Excepciones personalizadas",
    subtitle: "Custom exceptions",
    description: "Creación de excepciones propias para casos específicos.",
    date: "22-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entrada y salida",
    subtitle: "I/O en Java",
    description: "Lectura y escritura de datos desde consola.",
    date: "23-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Archivos de texto",
    subtitle: "File handling",
    description: "Manipulación de archivos de texto en Java.",
    date: "24-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Serialización",
    subtitle: "Objetos persistentes",
    description: "Convertir objetos en flujos de bytes para almacenamiento.",
    date: "25-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Marcas",
    subtitle: "HTML y CSS",
    description: "Creación de una página web estática con HTML5 y CSS3.",
    date: "28-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Estructura HTML",
    subtitle: "Etiquetas básicas",
    description: "Uso de etiquetas HTML para estructurar contenido.",
    date: "29-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Formularios HTML",
    subtitle: "Inputs y validación",
    description: "Creación de formularios interactivos en HTML.",
    date: "30-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CSS básico",
    subtitle: "Selectores y propiedades",
    description: "Aplicación de estilos básicos con CSS.",
    date: "31-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Modelo de caja CSS",
    subtitle: "Box model",
    description: "Entender margin, border, padding y content.",
    date: "04-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Introducción SQL",
    subtitle: "Consultas básicas",
    description: "Primeras consultas SELECT, INSERT y UPDATE.",
    date: "05-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cláusula WHERE",
    subtitle: "Filtrado de datos",
    description: "Uso de WHERE para filtrar resultados en consultas.",
    date: "06-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JOIN en SQL",
    subtitle: "Relaciones entre tablas",
    description: "Combinación de datos de múltiples tablas.",
    date: "07-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Funciones agregadas",
    subtitle: "COUNT, SUM, AVG",
    description: "Uso de funciones para cálculos en SQL.",
    date: "08-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GROUP BY y HAVING",
    subtitle: "Agrupación de datos",
    description: "Agrupar resultados y aplicar condiciones a grupos.",
    date: "11-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Trabajo Grupo",
    subtitle: "Aplicación de consola",
    description: "Desarrollo colaborativo de una aplicación en Java.",
    date: "12-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Subconsultas SQL",
    subtitle: "Queries anidadas",
    description: "Uso de subconsultas dentro de otras consultas.",
    date: "13-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Índices en bases de datos",
    subtitle: "Optimización",
    description: "Creación de índices para mejorar rendimiento.",
    date: "14-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Transacciones SQL",
    subtitle: "ACID properties",
    description: "Uso de transacciones para garantizar integridad de datos.",
    date: "15-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Vistas en SQL",
    subtitle: "Consultas guardadas",
    description: "Creación y uso de vistas para simplificar consultas.",
    date: "18-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Procedimientos almacenados",
    subtitle: "Stored procedures",
    description: "Creación de procedimientos reutilizables en la base de datos.",
    date: "19-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Control Versiones",
    subtitle: "Git y GitHub",
    description: "Uso de repositorios, commits y ramas.",
    date: "20-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Ramas en Git",
    subtitle: "Branching",
    description: "Creación y fusión de ramas en repositorios.",
    date: "21-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Merge y conflictos",
    subtitle: "Resolución de conflictos",
    description: "Manejo de conflictos al fusionar ramas.",
    date: "22-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Pull requests",
    subtitle: "Revisión de código",
    description: "Uso de pull requests para integrar cambios.",
    date: "25-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GitHub Actions",
    subtitle: "CI/CD básico",
    description: "Automatización de pruebas y despliegues.",
    date: "26-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Gitflow workflow",
    subtitle: "Flujo de trabajo",
    description: "Implementación de estrategias de branching.",
    date: "27-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tags y releases",
    subtitle: "Versiones",
    description: "Creación de versiones estables del proyecto.",
    date: "28-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Bases Datos",
    subtitle: "SQL",
    description: "Prueba práctica de consultas y diseño de tablas.",
    date: "29-11-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Flexbox CSS",
    subtitle: "Layout flexible",
    description: "Diseño de layouts responsive con Flexbox.",
    date: "02-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Grid CSS",
    subtitle: "Layout en cuadrícula",
    description: "Uso de CSS Grid para layouts complejos.",
    date: "03-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Media queries",
    subtitle: "Diseño responsive",
    description: "Adaptación de estilos según tamaño de pantalla.",
    date: "04-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Bootstrap framework",
    subtitle: "CSS framework",
    description: "Uso de Bootstrap para desarrollo rápido.",
    date: "05-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JavaScript introducción",
    subtitle: "Sintaxis básica",
    description: "Primeros pasos con JavaScript en el navegador.",
    date: "06-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "DOM manipulation",
    subtitle: "Interacción con HTML",
    description: "Manipulación del DOM con JavaScript.",
    date: "09-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Proyecto Web",
    subtitle: "Web responsive",
    description: "Adaptación de la web a dispositivos móviles.",
    date: "10-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Eventos JavaScript",
    subtitle: "Event listeners",
    description: "Manejo de eventos del usuario en páginas web.",
    date: "11-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Promesas JavaScript",
    subtitle: "Asincronía",
    description: "Uso de promesas para operaciones asíncronas.",
    date: "12-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Async/Await",
    subtitle: "Sintaxis moderna",
    description: "Simplificación de código asíncrono.",
    date: "13-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Fetch API",
    subtitle: "Peticiones HTTP",
    description: "Realizar peticiones a APIs externas.",
    date: "16-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JSON en JavaScript",
    subtitle: "Formato de datos",
    description: "Trabajo con objetos JSON en JavaScript.",
    date: "17-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Notas Evaluación",
    subtitle: "Resultados",
    description: "Publicación de notas de la primera evaluación.",
    date: "18-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LocalStorage",
    subtitle: "Almacenamiento local",
    description: "Guardar datos en el navegador del usuario.",
    date: "19-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SessionStorage",
    subtitle: "Almacenamiento temporal",
    description: "Uso de almacenamiento de sesión en navegadores.",
    date: "20-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cookies JavaScript",
    subtitle: "Datos persistentes",
    description: "Creación y gestión de cookies.",
    date: "23-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Vacaciones Navidad",
    subtitle: "Descanso",
    description: "Periodo de vacaciones navideñas.",
    date: "24-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Año Nuevo",
    subtitle: "Celebración",
    description: "Inicio del nuevo año.",
    date: "01-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Segunda Evaluación",
    subtitle: "Nuevos contenidos",
    description: "Comienzo de nuevos temas y módulos.",
    date: "08-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "TypeScript introducción",
    subtitle: "JavaScript tipado",
    description: "Primeros pasos con TypeScript.",
    date: "09-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tipos en TypeScript",
    subtitle: "Type system",
    description: "Sistema de tipos estático en TypeScript.",
    date: "10-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Interfaces TypeScript",
    subtitle: "Contratos de objetos",
    description: "Definición de estructuras de datos con interfaces.",
    date: "13-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Generics TypeScript",
    subtitle: "Tipos genéricos",
    description: "Uso de generics para código reutilizable.",
    date: "14-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Introducción Android",
    subtitle: "Apps móviles",
    description: "Primer contacto con Android Studio.",
    date: "15-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "XML en Android",
    subtitle: "Diseño de layouts",
    description: "Creación de interfaces con XML.",
    date: "16-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Componentes Android",
    subtitle: "Views y ViewGroups",
    description: "Uso de componentes básicos de UI.",
    date: "17-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ConstraintLayout",
    subtitle: "Layout avanzado",
    description: "Diseño de interfaces con ConstraintLayout.",
    date: "20-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "RecyclerView",
    subtitle: "Listas eficientes",
    description: "Implementación de listas optimizadas en Android.",
    date: "21-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Intents Android",
    subtitle: "Navegación entre Activities",
    description: "Uso de Intents para navegación.",
    date: "22-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Fragments Android",
    subtitle: "UI modular",
    description: "Creación de interfaces modulares con Fragments.",
    date: "23-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SharedPreferences",
    subtitle: "Almacenamiento local",
    description: "Guardar preferencias del usuario en Android.",
    date: "24-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Práctica Android",
    subtitle: "Activities",
    description: "Creación de una app con varias pantallas.",
    date: "27-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SQLite en Android",
    subtitle: "Base de datos local",
    description: "Uso de SQLite para almacenamiento persistente.",
    date: "28-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Room Database",
    subtitle: "ORM Android",
    description: "Uso de Room para acceso a base de datos.",
    date: "29-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "MVVM Architecture",
    subtitle: "Patrón arquitectónico",
    description: "Implementación del patrón MVVM en Android.",
    date: "30-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LiveData y ViewModel",
    subtitle: "Arquitectura Android",
    description: "Gestión de datos con LiveData y ViewModel.",
    date: "31-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Coroutines Kotlin",
    subtitle: "Programación asíncrona",
    description: "Uso de coroutines para tareas en background.",
    date: "03-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retrofit Android",
    subtitle: "Cliente HTTP",
    description: "Consumo de APIs REST con Retrofit.",
    date: "04-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Marcas",
    subtitle: "XML",
    description: "Examen sobre XML, DTD y XSD.",
    date: "05-02-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Glide y Picasso",
    subtitle: "Carga de imágenes",
    description: "Uso de librerías para cargar imágenes en Android.",
    date: "06-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Material Design",
    subtitle: "Diseño Android",
    description: "Implementación de componentes Material Design.",
    date: "07-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Navigation Component",
    subtitle: "Navegación Android",
    description: "Uso del Navigation Component para navegación.",
    date: "10-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "WorkManager",
    subtitle: "Tareas en background",
    description: "Programación de tareas diferidas en Android.",
    date: "11-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Notifications Android",
    subtitle: "Notificaciones push",
    description: "Implementación de notificaciones en Android.",
    date: "12-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firebase introducción",
    subtitle: "Backend as a service",
    description: "Configuración inicial de Firebase en Android.",
    date: "13-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Proyecto Bases Datos",
    subtitle: "CRUD",
    description: "Implementación de operaciones CRUD completas.",
    date: "14-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Firebase Authentication",
    subtitle: "Autenticación usuarios",
    description: "Implementación de login con Firebase.",
    date: "17-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firestore Database",
    subtitle: "Base de datos NoSQL",
    description: "Uso de Firestore para almacenar datos.",
    date: "18-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Firebase Storage",
    subtitle: "Almacenamiento de archivos",
    description: "Subida y descarga de archivos con Firebase Storage.",
    date: "19-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firebase Cloud Messaging",
    subtitle: "Notificaciones push",
    description: "Envío de notificaciones push con FCM.",
    date: "20-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Testing unitario",
    subtitle: "JUnit",
    description: "Creación de tests unitarios con JUnit.",
    date: "21-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Trabajo Acceso Datos",
    subtitle: "Ficheros",
    description: "Lectura y escritura de ficheros en Java.",
    date: "24-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Testing instrumentado",
    subtitle: "Espresso",
    description: "Tests de UI con Espresso en Android.",
    date: "25-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Mocking con Mockito",
    subtitle: "Tests con mocks",
    description: "Uso de Mockito para crear mocks en tests.",
    date: "26-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Code coverage",
    subtitle: "Cobertura de código",
    description: "Medición de cobertura de tests.",
    date: "27-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Continuous Integration",
    subtitle: "CI/CD pipelines",
    description: "Configuración de pipelines de integración continua.",
    date: "28-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Gradle build system",
    subtitle: "Automatización build",
    description: "Configuración avanzada de Gradle.",
    date: "03-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ProGuard y R8",
    subtitle: "Ofuscación de código",
    description: "Optimización y ofuscación de apps Android.",
    date: "04-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "App signing",
    subtitle: "Firma de aplicaciones",
    description: "Generación de keystore y firma de APK.",
    date: "05-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Play Store publishing",
    subtitle: "Publicación apps",
    description: "Pasos para publicar app en Google Play Store.",
    date: "06-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Examen Android",
    subtitle: "Evaluación práctica",
    description: "Desarrollo de una app funcional durante el examen.",
    date: "07-03-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "React Native introducción",
    subtitle: "Apps multiplataforma",
    description: "Primeros pasos con React Native.",
    date: "10-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Componentes React Native",
    subtitle: "View, Text, Image",
    description: "Uso de componentes básicos de React Native.",
    date: "11-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Estado y Props",
    subtitle: "Manejo de datos",
    description: "Gestión de estado y props en React Native.",
    date: "12-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Hooks React",
    subtitle: "useState y useEffect",
    description: "Uso de hooks en componentes funcionales.",
    date: "13-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "React Navigation",
    subtitle: "Navegación entre pantallas",
    description: "Implementación de navegación en React Native.",
    date: "14-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Final",
    subtitle: "Aplicación completa",
    description: "Inicio del proyecto integrador de todos los módulos.",
    date: "17-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "FlatList y SectionList",
    subtitle: "Listas optimizadas",
    description: "Renderizado eficiente de listas en React Native.",
    date: "18-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AsyncStorage",
    subtitle: "Almacenamiento local",
    description: "Guardar datos localmente en React Native.",
    date: "19-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Axios React Native",
    subtitle: "Cliente HTTP",
    description: "Consumo de APIs con Axios.",
    date: "20-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Context API",
    subtitle: "Estado global",
    description: "Manejo de estado global con Context.",
    date: "21-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Redux introducción",
    subtitle: "State management",
    description: "Gestión de estado con Redux.",
    date: "24-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Redux Toolkit",
    subtitle: "Redux moderno",
    description: "Uso de Redux Toolkit para simplificar Redux.",
    date: "25-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Styled Components",
    subtitle: "CSS en JS",
    description: "Estilizado de componentes con Styled Components.",
    date: "26-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Animaciones React Native",
    subtitle: "Animated API",
    description: "Creación de animaciones fluidas.",
    date: "27-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Gestos táctiles",
    subtitle: "PanResponder",
    description: "Manejo de gestos del usuario.",
    date: "28-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cámara y galería",
    subtitle: "Acceso multimedia",
    description: "Uso de cámara y acceso a galería de fotos.",
    date: "31-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Revisión Proyecto",
    subtitle: "Correcciones",
    description: "Mejoras y correcciones del proyecto final.",
    date: "02-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Geolocalización",
    subtitle: "GPS y mapas",
    description: "Uso de geolocalización en apps móviles.",
    date: "03-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Push Notifications",
    subtitle: "Notificaciones remotas",
    description: "Implementación de notificaciones push.",
    date: "04-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Deep linking",
    subtitle: "Enlaces profundos",
    description: "Navegación a pantallas específicas desde enlaces.",
    date: "07-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Biometría",
    subtitle: "Touch ID y Face ID",
    description: "Autenticación biométrica en apps.",
    date: "08-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Seguridad en apps",
    subtitle: "Best practices",
    description: "Prácticas de seguridad en desarrollo móvil.",
    date: "09-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Optimización rendimiento",
    subtitle: "Performance tuning",
    description: "Técnicas para mejorar rendimiento de apps.",
    date: "10-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Memory leaks",
    subtitle: "Gestión de memoria",
    description: "Detección y corrección de fugas de memoria.",
    date: "11-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Crashlytics",
    subtitle: "Monitoreo de errores",
    description: "Implementación de herramientas de monitoreo.",
    date: "14-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Analytics",
    subtitle: "Seguimiento de usuarios",
    description: "Implementación de analytics en apps.",
    date: "15-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "A/B Testing",
    subtitle: "Experimentación",
    description: "Pruebas A/B para optimizar experiencia.",
    date: "16-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "App Store Optimization",
    subtitle: "ASO",
    description: "Optimización para tiendas de aplicaciones.",
    date: "17-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Monetización apps",
    subtitle: "Modelos de negocio",
    description: "Estrategias de monetización de aplicaciones.",
    date: "18-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Entrega Final",
    subtitle: "Proyecto DAM",
    description: "Entrega definitiva del proyecto final.",
    date: "21-04-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "In-App Purchases",
    subtitle: "Compras integradas",
    description: "Implementación de compras dentro de la app.",
    date: "22-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Subscripciones",
    subtitle: "Modelo suscripción",
    description: "Implementación de sistema de suscripciones.",
    date: "23-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AdMob",
    subtitle: "Publicidad móvil",
    description: "Integración de anuncios con AdMob.",
    date: "24-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GDPR compliance",
    subtitle: "Protección datos",
    description: "Cumplimiento de regulaciones de privacidad.",
    date: "25-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Accesibilidad apps",
    subtitle: "Inclusión",
    description: "Diseño de apps accesibles para todos.",
    date: "28-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Internacionalización",
    subtitle: "i18n",
    description: "Soporte de múltiples idiomas en apps.",
    date: "29-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Localización",
    subtitle: "l10n",
    description: "Adaptación de apps a diferentes regiones.",
    date: "30-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Dark mode",
    subtitle: "Modo oscuro",
    description: "Implementación de tema oscuro en apps.",
    date: "02-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Adaptive layouts",
    subtitle: "Diseño adaptativo",
    description: "Interfaces que se adaptan a diferentes tamaños.",
    date: "05-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Presentación Proyecto",
    subtitle: "Defensa",
    description: "Exposición del proyecto delante del profesorado.",
    date: "06-05-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "WebView Android",
    subtitle: "Contenido web",
    description: "Integración de contenido web en apps nativas.",
    date: "07-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Hybrid apps",
    subtitle: "Apps híbridas",
    description: "Desarrollo de aplicaciones híbridas.",
    date: "08-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "PWA introducción",
    subtitle: "Progressive Web Apps",
    description: "Creación de Progressive Web Apps.",
    date: "09-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Service Workers",
    subtitle: "Funcionamiento offline",
    description: "Implementación de funcionalidad offline.",
    date: "12-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "App manifest",
    subtitle: "Configuración PWA",
    description: "Configuración de manifest para PWA.",
    date: "13-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cache strategies",
    subtitle: "Estrategias de caché",
    description: "Diferentes estrategias de caché en PWA.",
    date: "14-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Background sync",
    subtitle: "Sincronización background",
    description: "Sincronización de datos en segundo plano.",
    date: "15-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Web App Install",
    subtitle: "Instalación PWA",
    description: "Prompts de instalación de PWA.",
    date: "16-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Webpack configuración",
    subtitle: "Module bundler",
    description: "Configuración avanzada de Webpack.",
    date: "19-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Babel transpiler",
    subtitle: "JavaScript moderno",
    description: "Uso de Babel para compatibilidad.",
    date: "20-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ESLint y Prettier",
    subtitle: "Code quality",
    description: "Herramientas para mantener calidad de código.",
    date: "21-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Husky y hooks",
    subtitle: "Git hooks",
    description: "Automatización con hooks de Git.",
    date: "22-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Code review",
    subtitle: "Revisión de código",
    description: "Mejores prácticas para code review.",
    date: "23-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Pair programming",
    subtitle: "Programación en pareja",
    description: "Técnicas de pair programming.",
    date: "26-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Agile metodologías",
    subtitle: "Scrum y Kanban",
    description: "Introducción a metodologías ágiles.",
    date: "27-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Sprint planning",
    subtitle: "Planificación Scrum",
    description: "Cómo planificar sprints efectivamente.",
    date: "28-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Daily standups",
    subtitle: "Reuniones diarias",
    description: "Organización de daily standups.",
    date: "29-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retrospectivas",
    subtitle: "Mejora continua",
    description: "Cómo realizar retrospectivas efectivas.",
    date: "30-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "User stories",
    subtitle: "Historias de usuario",
    description: "Redacción de user stories efectivas.",
    date: "02-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Estimation técnicas",
    subtitle: "Planning poker",
    description: "Técnicas de estimación en equipos.",
    date: "03-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Velocity tracking",
    subtitle: "Seguimiento velocidad",
    description: "Medición de velocidad del equipo.",
    date: "04-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Burndown charts",
    subtitle: "Gráficos de progreso",
    description: "Uso de burndown charts en Scrum.",
    date: "05-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Technical debt",
    subtitle: "Deuda técnica",
    description: "Gestión de deuda técnica en proyectos.",
    date: "06-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Refactoring",
    subtitle: "Mejora de código",
    description: "Técnicas de refactoring de código.",
    date: "09-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Design patterns",
    subtitle: "Patrones de diseño",
    description: "Patrones de diseño comunes en desarrollo.",
    date: "10-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SOLID principles",
    subtitle: "Principios SOLID",
    description: "Aplicación de principios SOLID en código.",
    date: "11-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Clean code",
    subtitle: "Código limpio",
    description: "Prácticas para escribir código limpio.",
    date: "12-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Documentation",
    subtitle: "Documentación técnica",
    description: "Cómo documentar proyectos efectivamente.",
    date: "13-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API documentation",
    subtitle: "Swagger y OpenAPI",
    description: "Documentación de APIs con herramientas.",
    date: "16-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "README best practices",
    subtitle: "Archivos README",
    description: "Cómo escribir buenos archivos README.",
    date: "17-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Logging y monitoring",
    subtitle: "Observabilidad",
    description: "Implementación de logging y monitoring.",
    date: "18-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Error handling",
    subtitle: "Manejo de errores",
    description: "Estrategias de manejo de errores.",
    date: "19-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Fin Curso",
    subtitle: "DAM 1º",
    description: "Finalización del curso académico.",
    date: "20-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ceremonia graduación",
    subtitle: "Entrega diplomas",
    description: "Ceremonia de graduación del curso.",
    date: "23-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Portfolio development",
    subtitle: "Portafolio profesional",
    description: "Creación de portafolio de proyectos.",
    date: "24-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CV técnico",
    subtitle: "Curriculum vitae",
    description: "Elaboración de CV técnico para desarrolladores.",
    date: "25-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LinkedIn optimization",
    subtitle: "Perfil profesional",
    description: "Optimización de perfil de LinkedIn.",
    date: "26-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GitHub profile",
    subtitle: "Perfil GitHub",
    description: "Mejora de perfil de GitHub para empleabilidad.",
    date: "27-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Technical interviews",
    subtitle: "Entrevistas técnicas",
    description: "Preparación para entrevistas técnicas.",
    date: "30-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Coding challenges",
    subtitle: "Desafíos de código",
    description: "Práctica con desafíos de programación.",
    date: "01-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Algorithm practice",
    subtitle: "Algoritmos",
    description: "Práctica de algoritmos comunes.",
    date: "02-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Data structures review",
    subtitle: "Estructuras de datos",
    description: "Repaso de estructuras de datos fundamentales.",
    date: "03-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "System design",
    subtitle: "Diseño de sistemas",
    description: "Introducción al diseño de sistemas escalables.",
    date: "04-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Behavioral interviews",
    subtitle: "Entrevistas conductuales",
    description: "Preparación para preguntas conductuales.",
    date: "07-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Networking events",
    subtitle: "Eventos de networking",
    description: "Asistencia a eventos profesionales.",
    date: "08-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tech meetups",
    subtitle: "Encuentros tecnológicos",
    description: "Participación en meetups locales.",
    date: "09-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Open source contributions",
    subtitle: "Contribuciones OSS",
    description: "Cómo contribuir a proyectos open source.",
    date: "10-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Hackathons",
    subtitle: "Maratones de programación",
    description: "Participación en hackathons.",
    date: "11-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Side projects",
    subtitle: "Proyectos personales",
    description: "Desarrollo de proyectos personales.",
    date: "14-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Blog técnico",
    subtitle: "Escritura técnica",
    description: "Inicio de blog técnico personal.",
    date: "15-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tech talks",
    subtitle: "Charlas técnicas",
    description: "Preparación de charlas técnicas.",
    date: "16-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Mentorship",
    subtitle: "Mentoría",
    description: "Programas de mentoría para principiantes.",
    date: "17-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Community building",
    subtitle: "Construcción comunidad",
    description: "Participación en comunidades tech.",
    date: "18-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Continuous learning",
    subtitle: "Aprendizaje continuo",
    description: "Estrategias para seguir aprendiendo.",
    date: "21-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Online courses",
    subtitle: "Cursos online",
    description: "Plataformas de aprendizaje recomendadas.",
    date: "22-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tech podcasts",
    subtitle: "Podcasts tecnológicos",
    description: "Podcasts recomendados para desarrolladores.",
    date: "23-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tech books",
    subtitle: "Libros técnicos",
    description: "Libros imprescindibles para desarrolladores.",
    date: "24-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Certifications",
    subtitle: "Certificaciones",
    description: "Certificaciones relevantes para la carrera.",
    date: "25-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Specializations",
    subtitle: "Especializaciones",
    description: "Áreas de especialización en desarrollo.",
    date: "28-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Backend development",
    subtitle: "Desarrollo backend",
    description: "Profundización en desarrollo backend.",
    date: "29-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Frontend development",
    subtitle: "Desarrollo frontend",
    description: "Especialización en desarrollo frontend.",
    date: "30-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Full stack development",
    subtitle: "Desarrollo full stack",
    description: "Camino del desarrollador full stack.",
    date: "31-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Mobile development",
    subtitle: "Desarrollo móvil",
    description: "Especialización en desarrollo móvil.",
    date: "01-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "DevOps engineering",
    subtitle: "Ingeniería DevOps",
    description: "Introducción a la ingeniería DevOps.",
    date: "04-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cloud computing",
    subtitle: "Computación en nube",
    description: "Fundamentos de cloud computing.",
    date: "05-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AWS introducción",
    subtitle: "Amazon Web Services",
    description: "Primeros pasos con AWS.",
    date: "06-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Azure introducción",
    subtitle: "Microsoft Azure",
    description: "Fundamentos de Azure.",
    date: "07-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Google Cloud Platform",
    subtitle: "GCP",
    description: "Introducción a Google Cloud Platform.",
    date: "08-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Containerization",
    subtitle: "Docker",
    description: "Uso de contenedores con Docker.",
    date: "11-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Kubernetes",
    subtitle: "Orquestación",
    description: "Orquestación de contenedores con Kubernetes.",
    date: "12-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Microservices architecture",
    subtitle: "Arquitectura microservicios",
    description: "Diseño de arquitecturas de microservicios.",
    date: "13-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Serverless computing",
    subtitle: "Computación sin servidor",
    description: "Desarrollo con arquitectura serverless.",
    date: "14-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GraphQL",
    subtitle: "Query language",
    description: "Uso de GraphQL para APIs.",
    date: "15-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "gRPC",
    subtitle: "RPC framework",
    description: "Comunicación entre servicios con gRPC.",
    date: "18-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "WebSockets",
    subtitle: "Comunicación bidireccional",
    description: "Implementación de WebSockets.",
    date: "19-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Real-time applications",
    subtitle: "Apps en tiempo real",
    description: "Desarrollo de aplicaciones en tiempo real.",
    date: "20-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Message queues",
    subtitle: "Colas de mensajes",
    description: "Uso de message queues para desacoplamiento.",
    date: "21-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "RabbitMQ",
    subtitle: "Message broker",
    description: "Implementación de RabbitMQ.",
    date: "22-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Redis",
    subtitle: "In-memory database",
    description: "Uso de Redis para caché y más.",
    date: "25-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "MongoDB",
    subtitle: "NoSQL database",
    description: "Trabajo con MongoDB.",
    date: "26-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "PostgreSQL advanced",
    subtitle: "Base de datos relacional",
    description: "Características avanzadas de PostgreSQL.",
    date: "27-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Database optimization",
    subtitle: "Optimización BD",
    description: "Técnicas de optimización de bases de datos.",
    date: "28-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Database scaling",
    subtitle: "Escalabilidad BD",
    description: "Estrategias de escalado de bases de datos.",
    date: "29-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Sharding",
    subtitle: "Particionamiento horizontal",
    description: "Implementación de sharding en bases de datos.",
    date: "01-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Replication",
    subtitle: "Replicación de datos",
    description: "Configuración de replicación de bases de datos.",
    date: "02-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Backup strategies",
    subtitle: "Estrategias de backup",
    description: "Implementación de backups automáticos.",
    date: "03-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Disaster recovery",
    subtitle: "Recuperación desastres",
    description: "Planes de recuperación ante desastres.",
    date: "04-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "High availability",
    subtitle: "Alta disponibilidad",
    description: "Diseño de sistemas de alta disponibilidad.",
    date: "05-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Load balancing",
    subtitle: "Balanceo de carga",
    description: "Implementación de balanceadores de carga.",
    date: "08-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Caching strategies",
    subtitle: "Estrategias de caché",
    description: "Diferentes niveles y estrategias de caché.",
    date: "09-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "CDN usage",
    subtitle: "Content Delivery Network",
    description: "Uso de CDN para mejorar rendimiento.",
    date: "10-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Performance optimization",
    subtitle: "Optimización rendimiento",
    description: "Técnicas de optimización de rendimiento web.",
    date: "11-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Profiling tools",
    subtitle: "Herramientas profiling",
    description: "Uso de herramientas de profiling.",
    date: "12-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Metrics and KPIs",
    subtitle: "Métricas e indicadores",
    description: "Definición de métricas y KPIs importantes.",
    date: "15-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SLA y SLO",
    subtitle: "Service Level Agreements",
    description: "Definición de SLA y SLO en servicios.",
    date: "16-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Incident management",
    subtitle: "Gestión de incidentes",
    description: "Procesos de gestión de incidentes.",
    date: "17-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Postmortems",
    subtitle: "Análisis post-incidente",
    description: "Cómo realizar postmortems efectivos.",
    date: "18-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "On-call rotation",
    subtitle: "Guardias",
    description: "Organización de guardias de soporte.",
    date: "19-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Runbooks",
    subtitle: "Documentación operacional",
    description: "Creación de runbooks para operaciones.",
    date: "22-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Automation",
    subtitle: "Automatización",
    description: "Automatización de tareas operacionales.",
    date: "23-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Infrastructure as Code",
    subtitle: "IaC",
    description: "Gestión de infraestructura como código.",
    date: "24-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Terraform",
    subtitle: "Provisionamiento",
    description: "Uso de Terraform para provisionar infraestructura.",
    date: "25-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ansible",
    subtitle: "Configuration management",
    description: "Gestión de configuración con Ansible.",
    date: "26-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CI/CD pipelines",
    subtitle: "Integración continua",
    description: "Diseño de pipelines CI/CD efectivos.",
    date: "29-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Jenkins",
    subtitle: "Automation server",
    description: "Uso de Jenkins para CI/CD.",
    date: "30-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GitLab CI",
    subtitle: "CI/CD integrado",
    description: "Implementación de CI/CD con GitLab.",
    date: "01-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GitHub Actions advanced",
    subtitle: "Workflows complejos",
    description: "Workflows avanzados con GitHub Actions.",
    date: "02-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Feature flags",
    subtitle: "Feature toggles",
    description: "Implementación de feature flags.",
    date: "03-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Blue-green deployment",
    subtitle: "Estrategia despliegue",
    description: "Implementación de despliegues blue-green.",
    date: "06-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Canary releases",
    subtitle: "Despliegues canary",
    description: "Estrategia de despliegues canary.",
    date: "07-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Rolling deployments",
    subtitle: "Despliegues progresivos",
    description: "Implementación de rolling deployments.",
    date: "08-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Rollback strategies",
    subtitle: "Estrategias rollback",
    description: "Planificación de rollbacks automáticos.",
    date: "09-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Security best practices",
    subtitle: "Mejores prácticas seguridad",
    description: "Prácticas de seguridad en desarrollo.",
    date: "10-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "OWASP Top 10",
    subtitle: "Vulnerabilidades comunes",
    description: "Las 10 vulnerabilidades más comunes.",
    date: "13-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SQL injection prevention",
    subtitle: "Prevención inyección SQL",
    description: "Técnicas para prevenir inyección SQL.",
    date: "14-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "XSS prevention",
    subtitle: "Prevención Cross-Site Scripting",
    description: "Protección contra ataques XSS.",
    date: "15-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "CSRF protection",
    subtitle: "Protección CSRF",
    description: "Implementación de protección CSRF.",
    date: "16-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Authentication mechanisms",
    subtitle: "Mecanismos autenticación",
    description: "Diferentes mecanismos de autenticación.",
    date: "17-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "OAuth 2.0",
    subtitle: "Protocolo autorización",
    description: "Implementación de OAuth 2.0.",
    date: "20-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JWT tokens",
    subtitle: "JSON Web Tokens",
    description: "Uso de JWT para autenticación.",
    date: "21-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Session management",
    subtitle: "Gestión de sesiones",
    description: "Manejo seguro de sesiones de usuario.",
    date: "22-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Password hashing",
    subtitle: "Hash de contraseñas",
    description: "Almacenamiento seguro de contraseñas.",
    date: "23-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Two-factor authentication",
    subtitle: "Autenticación dos factores",
    description: "Implementación de 2FA.",
    date: "24-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Encryption",
    subtitle: "Cifrado de datos",
    description: "Técnicas de cifrado de datos.",
    date: "27-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "HTTPS y TLS",
    subtitle: "Comunicación segura",
    description: "Configuración de HTTPS y certificados TLS.",
    date: "28-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Security headers",
    subtitle: "Cabeceras de seguridad",
    description: "Configuración de security headers HTTP.",
    date: "29-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Content Security Policy",
    subtitle: "CSP",
    description: "Implementación de Content Security Policy.",
    date: "30-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Rate limiting",
    subtitle: "Limitación de peticiones",
    description: "Implementación de rate limiting en APIs.",
    date: "31-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "API security",
    subtitle: "Seguridad en APIs",
    description: "Mejores prácticas de seguridad para APIs.",
    date: "03-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API versioning",
    subtitle: "Versionado de APIs",
    description: "Estrategias de versionado de APIs.",
    date: "04-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "API documentation standards",
    subtitle: "Estándares documentación",
    description: "Estándares para documentar APIs.",
    date: "05-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API testing",
    subtitle: "Testing de APIs",
    description: "Herramientas y técnicas para testear APIs.",
    date: "06-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Postman advanced",
    subtitle: "Testing API avanzado",
    description: "Uso avanzado de Postman para testing.",
    date: "07-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API mocking",
    subtitle: "Mock de APIs",
    description: "Creación de mocks para desarrollo y testing.",
    date: "10-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Contract testing",
    subtitle: "Testing de contratos",
    description: "Implementación de contract testing.",
    date: "11-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Load testing",
    subtitle: "Pruebas de carga",
    description: "Herramientas para pruebas de carga.",
    date: "12-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Stress testing",
    subtitle: "Pruebas de estrés",
    description: "Identificación de límites del sistema.",
    date: "13-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Penetration testing",
    subtitle: "Pruebas de penetración",
    description: "Introducción a pen testing.",
    date: "14-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Security audits",
    subtitle: "Auditorías de seguridad",
    description: "Realización de auditorías de seguridad.",
    date: "17-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Compliance standards",
    subtitle: "Estándares de cumplimiento",
    description: "Comprensión de estándares como ISO 27001.",
    date: "18-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Data protection",
    subtitle: "Protección de datos",
    description: "Cumplimiento de normativas de protección de datos.",
    date: "19-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Privacy by design",
    subtitle: "Privacidad por diseño",
    description: "Principios de privacy by design.",
    date: "20-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ethical hacking",
    subtitle: "Hacking ético",
    description: "Fundamentos de hacking ético.",
    date: "21-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Bug bounty programs",
    subtitle: "Programas recompensas",
    description: "Participación en programas de bug bounty.",
    date: "24-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Vulnerability disclosure",
    subtitle: "Divulgación vulnerabilidades",
    description: "Proceso de divulgación responsable.",
    date: "25-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Secure coding practices",
    subtitle: "Código seguro",
    description: "Prácticas de codificación segura.",
    date: "26-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Code signing",
    subtitle: "Firma de código",
    description: "Importancia y proceso de firma de código.",
    date: "27-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Supply chain security",
    subtitle: "Seguridad cadena suministro",
    description: "Seguridad en dependencias y bibliotecas.",
    date: "28-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Dependency scanning",
    subtitle: "Escaneo dependencias",
    description: "Herramientas para escanear vulnerabilidades.",
    date: "01-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Static code analysis",
    subtitle: "Análisis estático",
    description: "Herramientas de análisis estático de código.",
    date: "02-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Dynamic code analysis",
    subtitle: "Análisis dinámico",
    description: "Técnicas de análisis dinámico de código.",
    date: "03-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Threat modeling",
    subtitle: "Modelado de amenazas",
    description: "Identificación y mitigación de amenazas.",
    date: "04-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Risk assessment",
    subtitle: "Evaluación de riesgos",
    description: "Metodologías de evaluación de riesgos.",
    date: "05-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Security awareness",
    subtitle: "Concienciación seguridad",
    description: "Importancia de la concienciación en seguridad.",
    date: "08-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Phishing awareness",
    subtitle: "Prevención phishing",
    description: "Identificación y prevención de phishing.",
    date: "09-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Social engineering",
    subtitle: "Ingeniería social",
    description: "Comprensión de ataques de ingeniería social.",
    date: "10-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Incident response plan",
    subtitle: "Plan respuesta incidentes",
    description: "Creación de plan de respuesta a incidentes.",
    date: "11-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Business continuity",
    subtitle: "Continuidad del negocio",
    description: "Planificación de continuidad del negocio.",
    date: "12-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Disaster recovery drills",
    subtitle: "Simulacros recuperación",
    description: "Realización de simulacros de recuperación.",
    date: "15-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Crisis communication",
    subtitle: "Comunicación crisis",
    description: "Estrategias de comunicación en crisis.",
    date: "16-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Stakeholder management",
    subtitle: "Gestión stakeholders",
    description: "Manejo de relaciones con stakeholders.",
    date: "17-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Project management basics",
    subtitle: "Fundamentos gestión proyectos",
    description: "Principios básicos de gestión de proyectos.",
    date: "18-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Agile at scale",
    subtitle: "Agile escalado",
    description: "Frameworks ágiles para grandes organizaciones.",
    date: "19-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SAFe framework",
    subtitle: "Scaled Agile Framework",
    description: "Introducción al framework SAFe.",
    date: "22-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LeSS framework",
    subtitle: "Large Scale Scrum",
    description: "Aplicación de Scrum a gran escala.",
    date: "23-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Nexus framework",
    subtitle: "Scrum escalado",
    description: "Framework Nexus para equipos Scrum.",
    date: "24-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Product ownership",
    subtitle: "Rol Product Owner",
    description: "Responsabilidades del Product Owner.",
    date: "26-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Product roadmap",
    subtitle: "Hoja de ruta producto",
    description: "Creación de roadmaps de producto.",
    date: "29-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Feature prioritization",
    subtitle: "Priorización features",
    description: "Técnicas de priorización de características.",
    date: "30-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "User research",
    subtitle: "Investigación usuarios",
    description: "Métodos de investigación de usuarios.",
    date: "31-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "User personas",
    subtitle: "Personas de usuario",
    description: "Creación de personas efectivas.",
    date: "02-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Customer journey mapping",
    subtitle: "Mapeo viaje cliente",
    description: "Técnicas de customer journey mapping.",
    date: "05-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "UX design basics",
    subtitle: "Fundamentos UX",
    description: "Principios básicos de diseño UX.",
    date: "06-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "UI design principles",
    subtitle: "Principios diseño UI",
    description: "Principios fundamentales de diseño de interfaces.",
    date: "07-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Design systems",
    subtitle: "Sistemas de diseño",
    description: "Creación y mantenimiento de design systems.",
    date: "08-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Wireframing",
    subtitle: "Prototipado básico",
    description: "Técnicas de wireframing para interfaces.",
    date: "09-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Prototyping",
    subtitle: "Creación prototipos",
    description: "Herramientas y técnicas de prototipado.",
    date: "12-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Usability testing",
    subtitle: "Pruebas usabilidad",
    description: "Realización de pruebas de usabilidad.",
    date: "13-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "A/B testing design",
    subtitle: "Testing diseño",
    description: "Pruebas A/B para decisiones de diseño.",
    date: "14-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Conversion optimization",
    subtitle: "Optimización conversión",
    description: "Técnicas de optimización de conversión.",
    date: "15-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Growth hacking",
    subtitle: "Crecimiento rápido",
    description: "Estrategias de growth hacking.",
    date: "16-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Viral loops",
    subtitle: "Crecimiento viral",
    description: "Diseño de mecanismos de crecimiento viral.",
    date: "19-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retention strategies",
    subtitle: "Estrategias retención",
    description: "Técnicas para retener usuarios.",
    date: "20-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Churn analysis",
    subtitle: "Análisis abandono",
    description: "Análisis y reducción de churn.",
    date: "21-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Customer feedback loops",
    subtitle: "Feedback clientes",
    description: "Establecimiento de ciclos de feedback.",
    date: "22-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Net Promoter Score",
    subtitle: "NPS",
    description: "Medición y mejora del NPS.",
    date: "23-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Customer satisfaction",
    subtitle: "Satisfacción cliente",
    description: "Medición de satisfacción del cliente.",
    date: "26-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Support systems",
    subtitle: "Sistemas de soporte",
    description: "Implementación de sistemas de soporte.",
    date: "27-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Chatbots",
    subtitle: "Asistentes automáticos",
    description: "Desarrollo de chatbots para soporte.",
    date: "28-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI and Machine Learning intro",
    subtitle: "IA y ML",
    description: "Introducción a IA y Machine Learning.",
    date: "29-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "ML algorithms",
    subtitle: "Algoritmos ML",
    description: "Algoritmos básicos de Machine Learning.",
    date: "30-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Neural networks",
    subtitle: "Redes neuronales",
    description: "Fundamentos de redes neuronales.",
    date: "02-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Deep learning",
    subtitle: "Aprendizaje profundo",
    description: "Introducción al deep learning.",
    date: "03-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Natural Language Processing",
    subtitle: "Procesamiento lenguaje",
    description: "Fundamentos de NLP.",
    date: "04-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Computer Vision",
    subtitle: "Visión por computador",
    description: "Introducción a Computer Vision.",
    date: "05-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI ethics",
    subtitle: "Ética en IA",
    description: "Consideraciones éticas en IA.",
    date: "06-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Bias in AI",
    subtitle: "Sesgos en IA",
    description: "Identificación y mitigación de sesgos.",
    date: "09-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI explainability",
    subtitle: "IA explicable",
    description: "Importancia de la explicabilidad en IA.",
    date: "10-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AI governance",
    subtitle: "Gobernanza IA",
    description: "Frameworks de gobernanza para IA.",
    date: "11-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Blockchain basics",
    subtitle: "Fundamentos blockchain",
    description: "Introducción a tecnología blockchain.",
    date: "12-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Smart contracts",
    subtitle: "Contratos inteligentes",
    description: "Desarrollo de smart contracts.",
    date: "13-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Web3 introduction",
    subtitle: "Web descentralizada",
    description: "Fundamentos de Web3.",
    date: "16-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Emerging technologies",
    subtitle: "Tecnologías emergentes",
    description: "Panorama de tecnologías emergentes.",
    date: "17-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Future of development",
    subtitle: "Futuro del desarrollo",
    description: "Tendencias futuras en desarrollo de software.",
    date: "18-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Career planning",
    subtitle: "Planificación carrera",
    description: "Estrategias de planificación de carrera.",
    date: "19-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Lifelong learning",
    subtitle: "Aprendizaje permanente",
    description: "Importancia del aprendizaje continuo.",
    date: "20-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  }
  ,{
    title: "Inicio curso DAM",
    subtitle: "Presentación del ciclo",
    description: "Comienzo del primer curso de Desarrollo de Aplicaciones Multiplataforma.",
    date: "09-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Instalación entorno",
    subtitle: "Configuración inicial",
    description: "Instalación de herramientas necesarias para el desarrollo.",
    date: "10-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Introducción Java",
    subtitle: "Sintaxis básica",
    description: "Primeros pasos con el lenguaje Java y su sintaxis.",
    date: "11-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Variables y tipos",
    subtitle: "Tipos de datos",
    description: "Estudio de variables primitivas y tipos de referencia en Java.",
    date: "12-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Operadores Java",
    subtitle: "Operadores lógicos",
    description: "Uso de operadores aritméticos, lógicos y relacionales.",
    date: "13-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Estructuras condicionales",
    subtitle: "If-else y switch",
    description: "Implementación de estructuras de decisión en programas.",
    date: "16-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Bucles en Java",
    subtitle: "For, while, do-while",
    description: "Uso de estructuras iterativas para repetir código.",
    date: "17-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Programación",
    subtitle: "Java básico",
    description: "Desarrollo del primer programa en Java utilizando estructuras básicas.",
    date: "18-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Arrays en Java",
    subtitle: "Colecciones básicas",
    description: "Declaración, inicialización y uso de arrays unidimensionales.",
    date: "19-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Arrays multidimensionales",
    subtitle: "Matrices",
    description: "Trabajo con arrays de dos o más dimensiones.",
    date: "20-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Métodos en Java",
    subtitle: "Funciones",
    description: "Creación y uso de métodos para modularizar código.",
    date: "23-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Sobrecarga de métodos",
    subtitle: "Polimorfismo básico",
    description: "Definición de múltiples métodos con el mismo nombre.",
    date: "24-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entornos Desarrollo",
    subtitle: "Uso de IDEs",
    description: "Aprendizaje del uso de IntelliJ y Visual Studio Code.",
    date: "25-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Depuración de código",
    subtitle: "Debugging",
    description: "Técnicas de depuración y detección de errores.",
    date: "26-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Programación orientada a objetos",
    subtitle: "POO introducción",
    description: "Conceptos básicos de la programación orientada a objetos.",
    date: "27-09-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Clases y objetos",
    subtitle: "Instancias",
    description: "Definición de clases y creación de objetos en Java.",
    date: "30-09-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Constructores",
    subtitle: "Inicialización de objetos",
    description: "Uso de constructores para inicializar objetos.",
    date: "01-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Práctica Bases Datos",
    subtitle: "Modelo relacional",
    description: "Diseño de una base de datos relacional y normalización.",
    date: "02-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Encapsulación",
    subtitle: "Modificadores de acceso",
    description: "Uso de public, private y protected en Java.",
    date: "03-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Getters y Setters",
    subtitle: "Acceso controlado",
    description: "Implementación de métodos de acceso a atributos privados.",
    date: "04-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Herencia en Java",
    subtitle: "Relaciones entre clases",
    description: "Uso de herencia para reutilizar código.",
    date: "07-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Polimorfismo",
    subtitle: "Override y overload",
    description: "Implementación de polimorfismo en Java.",
    date: "08-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entrega UML",
    subtitle: "Diagramas",
    description: "Entrega de diagramas de clases y casos de uso.",
    date: "09-10-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Clases abstractas",
    subtitle: "Abstracción",
    description: "Definición y uso de clases abstractas.",
    date: "10-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Interfaces en Java",
    subtitle: "Contratos de métodos",
    description: "Implementación de interfaces para definir comportamientos.",
    date: "11-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Collections Framework",
    subtitle: "List, Set, Map",
    description: "Uso de colecciones en Java para almacenar datos.",
    date: "14-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "ArrayList y LinkedList",
    subtitle: "Listas dinámicas",
    description: "Diferencias y uso de ArrayList y LinkedList.",
    date: "15-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "HashMap y TreeMap",
    subtitle: "Mapas clave-valor",
    description: "Almacenamiento de datos en estructuras de mapas.",
    date: "16-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "HashSet y TreeSet",
    subtitle: "Conjuntos únicos",
    description: "Uso de sets para almacenar elementos sin duplicados.",
    date: "17-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Programación",
    subtitle: "Evaluación teórica",
    description: "Examen sobre variables, condicionales y bucles.",
    date: "18-10-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Manejo de excepciones",
    subtitle: "Try-catch-finally",
    description: "Gestión de errores en tiempo de ejecución.",
    date: "21-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Excepciones personalizadas",
    subtitle: "Custom exceptions",
    description: "Creación de excepciones propias para casos específicos.",
    date: "22-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Entrada y salida",
    subtitle: "I/O en Java",
    description: "Lectura y escritura de datos desde consola.",
    date: "23-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Archivos de texto",
    subtitle: "File handling",
    description: "Manipulación de archivos de texto en Java.",
    date: "24-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Serialización",
    subtitle: "Objetos persistentes",
    description: "Convertir objetos en flujos de bytes para almacenamiento.",
    date: "25-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Marcas",
    subtitle: "HTML y CSS",
    description: "Creación de una página web estática con HTML5 y CSS3.",
    date: "28-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Estructura HTML",
    subtitle: "Etiquetas básicas",
    description: "Uso de etiquetas HTML para estructurar contenido.",
    date: "29-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Formularios HTML",
    subtitle: "Inputs y validación",
    description: "Creación de formularios interactivos en HTML.",
    date: "30-10-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CSS básico",
    subtitle: "Selectores y propiedades",
    description: "Aplicación de estilos básicos con CSS.",
    date: "31-10-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Modelo de caja CSS",
    subtitle: "Box model",
    description: "Entender margin, border, padding y content.",
    date: "04-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Introducción SQL",
    subtitle: "Consultas básicas",
    description: "Primeras consultas SELECT, INSERT y UPDATE.",
    date: "05-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cláusula WHERE",
    subtitle: "Filtrado de datos",
    description: "Uso de WHERE para filtrar resultados en consultas.",
    date: "06-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JOIN en SQL",
    subtitle: "Relaciones entre tablas",
    description: "Combinación de datos de múltiples tablas.",
    date: "07-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Funciones agregadas",
    subtitle: "COUNT, SUM, AVG",
    description: "Uso de funciones para cálculos en SQL.",
    date: "08-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GROUP BY y HAVING",
    subtitle: "Agrupación de datos",
    description: "Agrupar resultados y aplicar condiciones a grupos.",
    date: "11-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Trabajo Grupo",
    subtitle: "Aplicación de consola",
    description: "Desarrollo colaborativo de una aplicación en Java.",
    date: "12-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Subconsultas SQL",
    subtitle: "Queries anidadas",
    description: "Uso de subconsultas dentro de otras consultas.",
    date: "13-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Índices en bases de datos",
    subtitle: "Optimización",
    description: "Creación de índices para mejorar rendimiento.",
    date: "14-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Transacciones SQL",
    subtitle: "ACID properties",
    description: "Uso de transacciones para garantizar integridad de datos.",
    date: "15-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Vistas en SQL",
    subtitle: "Consultas guardadas",
    description: "Creación y uso de vistas para simplificar consultas.",
    date: "18-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Procedimientos almacenados",
    subtitle: "Stored procedures",
    description: "Creación de procedimientos reutilizables en la base de datos.",
    date: "19-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Control Versiones",
    subtitle: "Git y GitHub",
    description: "Uso de repositorios, commits y ramas.",
    date: "20-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Ramas en Git",
    subtitle: "Branching",
    description: "Creación y fusión de ramas en repositorios.",
    date: "21-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Merge y conflictos",
    subtitle: "Resolución de conflictos",
    description: "Manejo de conflictos al fusionar ramas.",
    date: "22-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Pull requests",
    subtitle: "Revisión de código",
    description: "Uso de pull requests para integrar cambios.",
    date: "25-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GitHub Actions",
    subtitle: "CI/CD básico",
    description: "Automatización de pruebas y despliegues.",
    date: "26-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Gitflow workflow",
    subtitle: "Flujo de trabajo",
    description: "Implementación de estrategias de branching.",
    date: "27-11-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tags y releases",
    subtitle: "Versiones",
    description: "Creación de versiones estables del proyecto.",
    date: "28-11-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Bases Datos",
    subtitle: "SQL",
    description: "Prueba práctica de consultas y diseño de tablas.",
    date: "29-11-2024",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Flexbox CSS",
    subtitle: "Layout flexible",
    description: "Diseño de layouts responsive con Flexbox.",
    date: "02-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Grid CSS",
    subtitle: "Layout en cuadrícula",
    description: "Uso de CSS Grid para layouts complejos.",
    date: "03-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Media queries",
    subtitle: "Diseño responsive",
    description: "Adaptación de estilos según tamaño de pantalla.",
    date: "04-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Bootstrap framework",
    subtitle: "CSS framework",
    description: "Uso de Bootstrap para desarrollo rápido.",
    date: "05-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JavaScript introducción",
    subtitle: "Sintaxis básica",
    description: "Primeros pasos con JavaScript en el navegador.",
    date: "06-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "DOM manipulation",
    subtitle: "Interacción con HTML",
    description: "Manipulación del DOM con JavaScript.",
    date: "09-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Proyecto Web",
    subtitle: "Web responsive",
    description: "Adaptación de la web a dispositivos móviles.",
    date: "10-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Eventos JavaScript",
    subtitle: "Event listeners",
    description: "Manejo de eventos del usuario en páginas web.",
    date: "11-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Promesas JavaScript",
    subtitle: "Asincronía",
    description: "Uso de promesas para operaciones asíncronas.",
    date: "12-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Async/Await",
    subtitle: "Sintaxis moderna",
    description: "Simplificación de código asíncrono.",
    date: "13-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Fetch API",
    subtitle: "Peticiones HTTP",
    description: "Realizar peticiones a APIs externas.",
    date: "16-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JSON en JavaScript",
    subtitle: "Formato de datos",
    description: "Trabajo con objetos JSON en JavaScript.",
    date: "17-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Notas Evaluación",
    subtitle: "Resultados",
    description: "Publicación de notas de la primera evaluación.",
    date: "18-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LocalStorage",
    subtitle: "Almacenamiento local",
    description: "Guardar datos en el navegador del usuario.",
    date: "19-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SessionStorage",
    subtitle: "Almacenamiento temporal",
    description: "Uso de almacenamiento de sesión en navegadores.",
    date: "20-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cookies JavaScript",
    subtitle: "Datos persistentes",
    description: "Creación y gestión de cookies.",
    date: "23-12-2024",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Vacaciones Navidad",
    subtitle: "Descanso",
    description: "Periodo de vacaciones navideñas.",
    date: "24-12-2024",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Año Nuevo",
    subtitle: "Celebración",
    description: "Inicio del nuevo año.",
    date: "01-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Segunda Evaluación",
    subtitle: "Nuevos contenidos",
    description: "Comienzo de nuevos temas y módulos.",
    date: "08-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "TypeScript introducción",
    subtitle: "JavaScript tipado",
    description: "Primeros pasos con TypeScript.",
    date: "09-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tipos en TypeScript",
    subtitle: "Type system",
    description: "Sistema de tipos estático en TypeScript.",
    date: "10-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Interfaces TypeScript",
    subtitle: "Contratos de objetos",
    description: "Definición de estructuras de datos con interfaces.",
    date: "13-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Generics TypeScript",
    subtitle: "Tipos genéricos",
    description: "Uso de generics para código reutilizable.",
    date: "14-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Introducción Android",
    subtitle: "Apps móviles",
    description: "Primer contacto con Android Studio.",
    date: "15-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "XML en Android",
    subtitle: "Diseño de layouts",
    description: "Creación de interfaces con XML.",
    date: "16-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Componentes Android",
    subtitle: "Views y ViewGroups",
    description: "Uso de componentes básicos de UI.",
    date: "17-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ConstraintLayout",
    subtitle: "Layout avanzado",
    description: "Diseño de interfaces con ConstraintLayout.",
    date: "20-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "RecyclerView",
    subtitle: "Listas eficientes",
    description: "Implementación de listas optimizadas en Android.",
    date: "21-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Intents Android",
    subtitle: "Navegación entre Activities",
    description: "Uso de Intents para navegación.",
    date: "22-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Fragments Android",
    subtitle: "UI modular",
    description: "Creación de interfaces modulares con Fragments.",
    date: "23-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SharedPreferences",
    subtitle: "Almacenamiento local",
    description: "Guardar preferencias del usuario en Android.",
    date: "24-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Práctica Android",
    subtitle: "Activities",
    description: "Creación de una app con varias pantallas.",
    date: "27-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SQLite en Android",
    subtitle: "Base de datos local",
    description: "Uso de SQLite para almacenamiento persistente.",
    date: "28-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Room Database",
    subtitle: "ORM Android",
    description: "Uso de Room para acceso a base de datos.",
    date: "29-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "MVVM Architecture",
    subtitle: "Patrón arquitectónico",
    description: "Implementación del patrón MVVM en Android.",
    date: "30-01-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LiveData y ViewModel",
    subtitle: "Arquitectura Android",
    description: "Gestión de datos con LiveData y ViewModel.",
    date: "31-01-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Coroutines Kotlin",
    subtitle: "Programación asíncrona",
    description: "Uso de coroutines para tareas en background.",
    date: "03-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retrofit Android",
    subtitle: "Cliente HTTP",
    description: "Consumo de APIs REST con Retrofit.",
    date: "04-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Examen Marcas",
    subtitle: "XML",
    description: "Examen sobre XML, DTD y XSD.",
    date: "05-02-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "Glide y Picasso",
    subtitle: "Carga de imágenes",
    description: "Uso de librerías para cargar imágenes en Android.",
    date: "06-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Material Design",
    subtitle: "Diseño Android",
    description: "Implementación de componentes Material Design.",
    date: "07-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Navigation Component",
    subtitle: "Navegación Android",
    description: "Uso del Navigation Component para navegación.",
    date: "10-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "WorkManager",
    subtitle: "Tareas en background",
    description: "Programación de tareas diferidas en Android.",
    date: "11-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Notifications Android",
    subtitle: "Notificaciones push",
    description: "Implementación de notificaciones en Android.",
    date: "12-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firebase introducción",
    subtitle: "Backend as a service",
    description: "Configuración inicial de Firebase en Android.",
    date: "13-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Proyecto Bases Datos",
    subtitle: "CRUD",
    description: "Implementación de operaciones CRUD completas.",
    date: "14-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Firebase Authentication",
    subtitle: "Autenticación usuarios",
    description: "Implementación de login con Firebase.",
    date: "17-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firestore Database",
    subtitle: "Base de datos NoSQL",
    description: "Uso de Firestore para almacenar datos.",
    date: "18-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Firebase Storage",
    subtitle: "Almacenamiento de archivos",
    description: "Subida y descarga de archivos con Firebase Storage.",
    date: "19-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Firebase Cloud Messaging",
    subtitle: "Notificaciones push",
    description: "Envío de notificaciones push con FCM.",
    date: "20-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Testing unitario",
    subtitle: "JUnit",
    description: "Creación de tests unitarios con JUnit.",
    date: "21-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Trabajo Acceso Datos",
    subtitle: "Ficheros",
    description: "Lectura y escritura de ficheros en Java.",
    date: "24-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Testing instrumentado",
    subtitle: "Espresso",
    description: "Tests de UI con Espresso en Android.",
    date: "25-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Mocking con Mockito",
    subtitle: "Tests con mocks",
    description: "Uso de Mockito para crear mocks en tests.",
    date: "26-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Code coverage",
    subtitle: "Cobertura de código",
    description: "Medición de cobertura de tests.",
    date: "27-02-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Continuous Integration",
    subtitle: "CI/CD pipelines",
    description: "Configuración de pipelines de integración continua.",
    date: "28-02-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Gradle build system",
    subtitle: "Automatización build",
    description: "Configuración avanzada de Gradle.",
    date: "03-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ProGuard y R8",
    subtitle: "Ofuscación de código",
    description: "Optimización y ofuscación de apps Android.",
    date: "04-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "App signing",
    subtitle: "Firma de aplicaciones",
    description: "Generación de keystore y firma de APK.",
    date: "05-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Play Store publishing",
    subtitle: "Publicación apps",
    description: "Pasos para publicar app en Google Play Store.",
    date: "06-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Examen Android",
    subtitle: "Evaluación práctica",
    description: "Desarrollo de una app funcional durante el examen.",
    date: "07-03-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "React Native introducción",
    subtitle: "Apps multiplataforma",
    description: "Primeros pasos con React Native.",
    date: "10-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Componentes React Native",
    subtitle: "View, Text, Image",
    description: "Uso de componentes básicos de React Native.",
    date: "11-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Estado y Props",
    subtitle: "Manejo de datos",
    description: "Gestión de estado y props en React Native.",
    date: "12-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Hooks React",
    subtitle: "useState y useEffect",
    description: "Uso de hooks en componentes funcionales.",
    date: "13-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "React Navigation",
    subtitle: "Navegación entre pantallas",
    description: "Implementación de navegación en React Native.",
    date: "14-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Proyecto Final",
    subtitle: "Aplicación completa",
    description: "Inicio del proyecto integrador de todos los módulos.",
    date: "17-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "FlatList y SectionList",
    subtitle: "Listas optimizadas",
    description: "Renderizado eficiente de listas en React Native.",
    date: "18-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AsyncStorage",
    subtitle: "Almacenamiento local",
    description: "Guardar datos localmente en React Native.",
    date: "19-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Axios React Native",
    subtitle: "Cliente HTTP",
    description: "Consumo de APIs con Axios.",
    date: "20-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Context API",
    subtitle: "Estado global",
    description: "Manejo de estado global con Context.",
    date: "21-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Redux introducción",
    subtitle: "State management",
    description: "Gestión de estado con Redux.",
    date: "24-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Redux Toolkit",
    subtitle: "Redux moderno",
    description: "Uso de Redux Toolkit para simplificar Redux.",
    date: "25-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Styled Components",
    subtitle: "CSS en JS",
    description: "Estilizado de componentes con Styled Components.",
    date: "26-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Animaciones React Native",
    subtitle: "Animated API",
    description: "Creación de animaciones fluidas.",
    date: "27-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Gestos táctiles",
    subtitle: "PanResponder",
    description: "Manejo de gestos del usuario.",
    date: "28-03-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cámara y galería",
    subtitle: "Acceso multimedia",
    description: "Uso de cámara y acceso a galería de fotos.",
    date: "31-03-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Revisión Proyecto",
    subtitle: "Correcciones",
    description: "Mejoras y correcciones del proyecto final.",
    date: "02-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Geolocalización",
    subtitle: "GPS y mapas",
    description: "Uso de geolocalización en apps móviles.",
    date: "03-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Push Notifications",
    subtitle: "Notificaciones remotas",
    description: "Implementación de notificaciones push.",
    date: "04-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Deep linking",
    subtitle: "Enlaces profundos",
    description: "Navegación a pantallas específicas desde enlaces.",
    date: "07-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Biometría",
    subtitle: "Touch ID y Face ID",
    description: "Autenticación biométrica en apps.",
    date: "08-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Seguridad en apps",
    subtitle: "Best practices",
    description: "Prácticas de seguridad en desarrollo móvil.",
    date: "09-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Optimización rendimiento",
    subtitle: "Performance tuning",
    description: "Técnicas para mejorar rendimiento de apps.",
    date: "10-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Memory leaks",
    subtitle: "Gestión de memoria",
    description: "Detección y corrección de fugas de memoria.",
    date: "11-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Crashlytics",
    subtitle: "Monitoreo de errores",
    description: "Implementación de herramientas de monitoreo.",
    date: "14-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Analytics",
    subtitle: "Seguimiento de usuarios",
    description: "Implementación de analytics en apps.",
    date: "15-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "A/B Testing",
    subtitle: "Experimentación",
    description: "Pruebas A/B para optimizar experiencia.",
    date: "16-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "App Store Optimization",
    subtitle: "ASO",
    description: "Optimización para tiendas de aplicaciones.",
    date: "17-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Monetización apps",
    subtitle: "Modelos de negocio",
    description: "Estrategias de monetización de aplicaciones.",
    date: "18-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Entrega Final",
    subtitle: "Proyecto DAM",
    description: "Entrega definitiva del proyecto final.",
    date: "21-04-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "In-App Purchases",
    subtitle: "Compras integradas",
    description: "Implementación de compras dentro de la app.",
    date: "22-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Subscripciones",
    subtitle: "Modelo suscripción",
    description: "Implementación de sistema de suscripciones.",
    date: "23-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AdMob",
    subtitle: "Publicidad móvil",
    description: "Integración de anuncios con AdMob.",
    date: "24-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GDPR compliance",
    subtitle: "Protección datos",
    description: "Cumplimiento de regulaciones de privacidad.",
    date: "25-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Accesibilidad apps",
    subtitle: "Inclusión",
    description: "Diseño de apps accesibles para todos.",
    date: "28-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Internacionalización",
    subtitle: "i18n",
    description: "Soporte de múltiples idiomas en apps.",
    date: "29-04-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Localización",
    subtitle: "l10n",
    description: "Adaptación de apps a diferentes regiones.",
    date: "30-04-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Dark mode",
    subtitle: "Modo oscuro",
    description: "Implementación de tema oscuro en apps.",
    date: "02-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Adaptive layouts",
    subtitle: "Diseño adaptativo",
    description: "Interfaces que se adaptan a diferentes tamaños.",
    date: "05-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Presentación Proyecto",
    subtitle: "Defensa",
    description: "Exposición del proyecto delante del profesorado.",
    date: "06-05-2025",
    colorImage: require("../assets/images/redImg.png")
  },
  {
    title: "WebView Android",
    subtitle: "Contenido web",
    description: "Integración de contenido web en apps nativas.",
    date: "07-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Hybrid apps",
    subtitle: "Apps híbridas",
    description: "Desarrollo de aplicaciones híbridas.",
    date: "08-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "PWA introducción",
    subtitle: "Progressive Web Apps",
    description: "Creación de Progressive Web Apps.",
    date: "09-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Service Workers",
    subtitle: "Funcionamiento offline",
    description: "Implementación de funcionalidad offline.",
    date: "12-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "App manifest",
    subtitle: "Configuración PWA",
    description: "Configuración de manifest para PWA.",
    date: "13-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cache strategies",
    subtitle: "Estrategias de caché",
    description: "Diferentes estrategias de caché en PWA.",
    date: "14-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Background sync",
    subtitle: "Sincronización background",
    description: "Sincronización de datos en segundo plano.",
    date: "15-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Web App Install",
    subtitle: "Instalación PWA",
    description: "Prompts de instalación de PWA.",
    date: "16-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Webpack configuración",
    subtitle: "Module bundler",
    description: "Configuración avanzada de Webpack.",
    date: "19-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Babel transpiler",
    subtitle: "JavaScript moderno",
    description: "Uso de Babel para compatibilidad.",
    date: "20-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "ESLint y Prettier",
    subtitle: "Code quality",
    description: "Herramientas para mantener calidad de código.",
    date: "21-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Husky y hooks",
    subtitle: "Git hooks",
    description: "Automatización con hooks de Git.",
    date: "22-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Code review",
    subtitle: "Revisión de código",
    description: "Mejores prácticas para code review.",
    date: "23-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Pair programming",
    subtitle: "Programación en pareja",
    description: "Técnicas de pair programming.",
    date: "26-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Agile metodologías",
    subtitle: "Scrum y Kanban",
    description: "Introducción a metodologías ágiles.",
    date: "27-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Sprint planning",
    subtitle: "Planificación Scrum",
    description: "Cómo planificar sprints efectivamente.",
    date: "28-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Daily standups",
    subtitle: "Reuniones diarias",
    description: "Organización de daily standups.",
    date: "29-05-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retrospectivas",
    subtitle: "Mejora continua",
    description: "Cómo realizar retrospectivas efectivas.",
    date: "30-05-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "User stories",
    subtitle: "Historias de usuario",
    description: "Redacción de user stories efectivas.",
    date: "02-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Estimation técnicas",
    subtitle: "Planning poker",
    description: "Técnicas de estimación en equipos.",
    date: "03-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Velocity tracking",
    subtitle: "Seguimiento velocidad",
    description: "Medición de velocidad del equipo.",
    date: "04-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Burndown charts",
    subtitle: "Gráficos de progreso",
    description: "Uso de burndown charts en Scrum.",
    date: "05-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Technical debt",
    subtitle: "Deuda técnica",
    description: "Gestión de deuda técnica en proyectos.",
    date: "06-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Refactoring",
    subtitle: "Mejora de código",
    description: "Técnicas de refactoring de código.",
    date: "09-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Design patterns",
    subtitle: "Patrones de diseño",
    description: "Patrones de diseño comunes en desarrollo.",
    date: "10-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SOLID principles",
    subtitle: "Principios SOLID",
    description: "Aplicación de principios SOLID en código.",
    date: "11-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Clean code",
    subtitle: "Código limpio",
    description: "Prácticas para escribir código limpio.",
    date: "12-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Documentation",
    subtitle: "Documentación técnica",
    description: "Cómo documentar proyectos efectivamente.",
    date: "13-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API documentation",
    subtitle: "Swagger y OpenAPI",
    description: "Documentación de APIs con herramientas.",
    date: "16-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "README best practices",
    subtitle: "Archivos README",
    description: "Cómo escribir buenos archivos README.",
    date: "17-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Logging y monitoring",
    subtitle: "Observabilidad",
    description: "Implementación de logging y monitoring.",
    date: "18-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Error handling",
    subtitle: "Manejo de errores",
    description: "Estrategias de manejo de errores.",
    date: "19-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Fin Curso",
    subtitle: "DAM 1º",
    description: "Finalización del curso académico.",
    date: "20-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ceremonia graduación",
    subtitle: "Entrega diplomas",
    description: "Ceremonia de graduación del curso.",
    date: "23-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Portfolio development",
    subtitle: "Portafolio profesional",
    description: "Creación de portafolio de proyectos.",
    date: "24-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CV técnico",
    subtitle: "Curriculum vitae",
    description: "Elaboración de CV técnico para desarrolladores.",
    date: "25-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LinkedIn optimization",
    subtitle: "Perfil profesional",
    description: "Optimización de perfil de LinkedIn.",
    date: "26-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GitHub profile",
    subtitle: "Perfil GitHub",
    description: "Mejora de perfil de GitHub para empleabilidad.",
    date: "27-06-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Technical interviews",
    subtitle: "Entrevistas técnicas",
    description: "Preparación para entrevistas técnicas.",
    date: "30-06-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Coding challenges",
    subtitle: "Desafíos de código",
    description: "Práctica con desafíos de programación.",
    date: "01-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Algorithm practice",
    subtitle: "Algoritmos",
    description: "Práctica de algoritmos comunes.",
    date: "02-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Data structures review",
    subtitle: "Estructuras de datos",
    description: "Repaso de estructuras de datos fundamentales.",
    date: "03-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "System design",
    subtitle: "Diseño de sistemas",
    description: "Introducción al diseño de sistemas escalables.",
    date: "04-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Behavioral interviews",
    subtitle: "Entrevistas conductuales",
    description: "Preparación para preguntas conductuales.",
    date: "07-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Networking events",
    subtitle: "Eventos de networking",
    description: "Asistencia a eventos profesionales.",
    date: "08-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tech meetups",
    subtitle: "Encuentros tecnológicos",
    description: "Participación en meetups locales.",
    date: "09-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Open source contributions",
    subtitle: "Contribuciones OSS",
    description: "Cómo contribuir a proyectos open source.",
    date: "10-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Hackathons",
    subtitle: "Maratones de programación",
    description: "Participación en hackathons.",
    date: "11-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Side projects",
    subtitle: "Proyectos personales",
    description: "Desarrollo de proyectos personales.",
    date: "14-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Blog técnico",
    subtitle: "Escritura técnica",
    description: "Inicio de blog técnico personal.",
    date: "15-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tech talks",
    subtitle: "Charlas técnicas",
    description: "Preparación de charlas técnicas.",
    date: "16-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Mentorship",
    subtitle: "Mentoría",
    description: "Programas de mentoría para principiantes.",
    date: "17-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Community building",
    subtitle: "Construcción comunidad",
    description: "Participación en comunidades tech.",
    date: "18-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Continuous learning",
    subtitle: "Aprendizaje continuo",
    description: "Estrategias para seguir aprendiendo.",
    date: "21-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Online courses",
    subtitle: "Cursos online",
    description: "Plataformas de aprendizaje recomendadas.",
    date: "22-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Tech podcasts",
    subtitle: "Podcasts tecnológicos",
    description: "Podcasts recomendados para desarrolladores.",
    date: "23-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Tech books",
    subtitle: "Libros técnicos",
    description: "Libros imprescindibles para desarrolladores.",
    date: "24-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Certifications",
    subtitle: "Certificaciones",
    description: "Certificaciones relevantes para la carrera.",
    date: "25-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Specializations",
    subtitle: "Especializaciones",
    description: "Áreas de especialización en desarrollo.",
    date: "28-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Backend development",
    subtitle: "Desarrollo backend",
    description: "Profundización en desarrollo backend.",
    date: "29-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Frontend development",
    subtitle: "Desarrollo frontend",
    description: "Especialización en desarrollo frontend.",
    date: "30-07-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Full stack development",
    subtitle: "Desarrollo full stack",
    description: "Camino del desarrollador full stack.",
    date: "31-07-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Mobile development",
    subtitle: "Desarrollo móvil",
    description: "Especialización en desarrollo móvil.",
    date: "01-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "DevOps engineering",
    subtitle: "Ingeniería DevOps",
    description: "Introducción a la ingeniería DevOps.",
    date: "04-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Cloud computing",
    subtitle: "Computación en nube",
    description: "Fundamentos de cloud computing.",
    date: "05-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AWS introducción",
    subtitle: "Amazon Web Services",
    description: "Primeros pasos con AWS.",
    date: "06-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Azure introducción",
    subtitle: "Microsoft Azure",
    description: "Fundamentos de Azure.",
    date: "07-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Google Cloud Platform",
    subtitle: "GCP",
    description: "Introducción a Google Cloud Platform.",
    date: "08-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Containerization",
    subtitle: "Docker",
    description: "Uso de contenedores con Docker.",
    date: "11-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Kubernetes",
    subtitle: "Orquestación",
    description: "Orquestación de contenedores con Kubernetes.",
    date: "12-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Microservices architecture",
    subtitle: "Arquitectura microservicios",
    description: "Diseño de arquitecturas de microservicios.",
    date: "13-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Serverless computing",
    subtitle: "Computación sin servidor",
    description: "Desarrollo con arquitectura serverless.",
    date: "14-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GraphQL",
    subtitle: "Query language",
    description: "Uso de GraphQL para APIs.",
    date: "15-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "gRPC",
    subtitle: "RPC framework",
    description: "Comunicación entre servicios con gRPC.",
    date: "18-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "WebSockets",
    subtitle: "Comunicación bidireccional",
    description: "Implementación de WebSockets.",
    date: "19-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Real-time applications",
    subtitle: "Apps en tiempo real",
    description: "Desarrollo de aplicaciones en tiempo real.",
    date: "20-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Message queues",
    subtitle: "Colas de mensajes",
    description: "Uso de message queues para desacoplamiento.",
    date: "21-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "RabbitMQ",
    subtitle: "Message broker",
    description: "Implementación de RabbitMQ.",
    date: "22-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Redis",
    subtitle: "In-memory database",
    description: "Uso de Redis para caché y más.",
    date: "25-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "MongoDB",
    subtitle: "NoSQL database",
    description: "Trabajo con MongoDB.",
    date: "26-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "PostgreSQL advanced",
    subtitle: "Base de datos relacional",
    description: "Características avanzadas de PostgreSQL.",
    date: "27-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Database optimization",
    subtitle: "Optimización BD",
    description: "Técnicas de optimización de bases de datos.",
    date: "28-08-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Database scaling",
    subtitle: "Escalabilidad BD",
    description: "Estrategias de escalado de bases de datos.",
    date: "29-08-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Sharding",
    subtitle: "Particionamiento horizontal",
    description: "Implementación de sharding en bases de datos.",
    date: "01-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Replication",
    subtitle: "Replicación de datos",
    description: "Configuración de replicación de bases de datos.",
    date: "02-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Backup strategies",
    subtitle: "Estrategias de backup",
    description: "Implementación de backups automáticos.",
    date: "03-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Disaster recovery",
    subtitle: "Recuperación desastres",
    description: "Planes de recuperación ante desastres.",
    date: "04-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "High availability",
    subtitle: "Alta disponibilidad",
    description: "Diseño de sistemas de alta disponibilidad.",
    date: "05-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Load balancing",
    subtitle: "Balanceo de carga",
    description: "Implementación de balanceadores de carga.",
    date: "08-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Caching strategies",
    subtitle: "Estrategias de caché",
    description: "Diferentes niveles y estrategias de caché.",
    date: "09-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "CDN usage",
    subtitle: "Content Delivery Network",
    description: "Uso de CDN para mejorar rendimiento.",
    date: "10-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Performance optimization",
    subtitle: "Optimización rendimiento",
    description: "Técnicas de optimización de rendimiento web.",
    date: "11-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Profiling tools",
    subtitle: "Herramientas profiling",
    description: "Uso de herramientas de profiling.",
    date: "12-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Metrics and KPIs",
    subtitle: "Métricas e indicadores",
    description: "Definición de métricas y KPIs importantes.",
    date: "15-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SLA y SLO",
    subtitle: "Service Level Agreements",
    description: "Definición de SLA y SLO en servicios.",
    date: "16-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Incident management",
    subtitle: "Gestión de incidentes",
    description: "Procesos de gestión de incidentes.",
    date: "17-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Postmortems",
    subtitle: "Análisis post-incidente",
    description: "Cómo realizar postmortems efectivos.",
    date: "18-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "On-call rotation",
    subtitle: "Guardias",
    description: "Organización de guardias de soporte.",
    date: "19-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Runbooks",
    subtitle: "Documentación operacional",
    description: "Creación de runbooks para operaciones.",
    date: "22-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Automation",
    subtitle: "Automatización",
    description: "Automatización de tareas operacionales.",
    date: "23-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Infrastructure as Code",
    subtitle: "IaC",
    description: "Gestión de infraestructura como código.",
    date: "24-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Terraform",
    subtitle: "Provisionamiento",
    description: "Uso de Terraform para provisionar infraestructura.",
    date: "25-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ansible",
    subtitle: "Configuration management",
    description: "Gestión de configuración con Ansible.",
    date: "26-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "CI/CD pipelines",
    subtitle: "Integración continua",
    description: "Diseño de pipelines CI/CD efectivos.",
    date: "29-09-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Jenkins",
    subtitle: "Automation server",
    description: "Uso de Jenkins para CI/CD.",
    date: "30-09-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "GitLab CI",
    subtitle: "CI/CD integrado",
    description: "Implementación de CI/CD con GitLab.",
    date: "01-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "GitHub Actions advanced",
    subtitle: "Workflows complejos",
    description: "Workflows avanzados con GitHub Actions.",
    date: "02-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Feature flags",
    subtitle: "Feature toggles",
    description: "Implementación de feature flags.",
    date: "03-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Blue-green deployment",
    subtitle: "Estrategia despliegue",
    description: "Implementación de despliegues blue-green.",
    date: "06-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Canary releases",
    subtitle: "Despliegues canary",
    description: "Estrategia de despliegues canary.",
    date: "07-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Rolling deployments",
    subtitle: "Despliegues progresivos",
    description: "Implementación de rolling deployments.",
    date: "08-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Rollback strategies",
    subtitle: "Estrategias rollback",
    description: "Planificación de rollbacks automáticos.",
    date: "09-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Security best practices",
    subtitle: "Mejores prácticas seguridad",
    description: "Prácticas de seguridad en desarrollo.",
    date: "10-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "OWASP Top 10",
    subtitle: "Vulnerabilidades comunes",
    description: "Las 10 vulnerabilidades más comunes.",
    date: "13-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "SQL injection prevention",
    subtitle: "Prevención inyección SQL",
    description: "Técnicas para prevenir inyección SQL.",
    date: "14-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "XSS prevention",
    subtitle: "Prevención Cross-Site Scripting",
    description: "Protección contra ataques XSS.",
    date: "15-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "CSRF protection",
    subtitle: "Protección CSRF",
    description: "Implementación de protección CSRF.",
    date: "16-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Authentication mechanisms",
    subtitle: "Mecanismos autenticación",
    description: "Diferentes mecanismos de autenticación.",
    date: "17-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "OAuth 2.0",
    subtitle: "Protocolo autorización",
    description: "Implementación de OAuth 2.0.",
    date: "20-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "JWT tokens",
    subtitle: "JSON Web Tokens",
    description: "Uso de JWT para autenticación.",
    date: "21-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Session management",
    subtitle: "Gestión de sesiones",
    description: "Manejo seguro de sesiones de usuario.",
    date: "22-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Password hashing",
    subtitle: "Hash de contraseñas",
    description: "Almacenamiento seguro de contraseñas.",
    date: "23-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Two-factor authentication",
    subtitle: "Autenticación dos factores",
    description: "Implementación de 2FA.",
    date: "24-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Encryption",
    subtitle: "Cifrado de datos",
    description: "Técnicas de cifrado de datos.",
    date: "27-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "HTTPS y TLS",
    subtitle: "Comunicación segura",
    description: "Configuración de HTTPS y certificados TLS.",
    date: "28-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Security headers",
    subtitle: "Cabeceras de seguridad",
    description: "Configuración de security headers HTTP.",
    date: "29-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Content Security Policy",
    subtitle: "CSP",
    description: "Implementación de Content Security Policy.",
    date: "30-10-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Rate limiting",
    subtitle: "Limitación de peticiones",
    description: "Implementación de rate limiting en APIs.",
    date: "31-10-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "API security",
    subtitle: "Seguridad en APIs",
    description: "Mejores prácticas de seguridad para APIs.",
    date: "03-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API versioning",
    subtitle: "Versionado de APIs",
    description: "Estrategias de versionado de APIs.",
    date: "04-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "API documentation standards",
    subtitle: "Estándares documentación",
    description: "Estándares para documentar APIs.",
    date: "05-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API testing",
    subtitle: "Testing de APIs",
    description: "Herramientas y técnicas para testear APIs.",
    date: "06-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Postman advanced",
    subtitle: "Testing API avanzado",
    description: "Uso avanzado de Postman para testing.",
    date: "07-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "API mocking",
    subtitle: "Mock de APIs",
    description: "Creación de mocks para desarrollo y testing.",
    date: "10-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Contract testing",
    subtitle: "Testing de contratos",
    description: "Implementación de contract testing.",
    date: "11-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Load testing",
    subtitle: "Pruebas de carga",
    description: "Herramientas para pruebas de carga.",
    date: "12-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Stress testing",
    subtitle: "Pruebas de estrés",
    description: "Identificación de límites del sistema.",
    date: "13-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Penetration testing",
    subtitle: "Pruebas de penetración",
    description: "Introducción a pen testing.",
    date: "14-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Security audits",
    subtitle: "Auditorías de seguridad",
    description: "Realización de auditorías de seguridad.",
    date: "17-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Compliance standards",
    subtitle: "Estándares de cumplimiento",
    description: "Comprensión de estándares como ISO 27001.",
    date: "18-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Data protection",
    subtitle: "Protección de datos",
    description: "Cumplimiento de normativas de protección de datos.",
    date: "19-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Privacy by design",
    subtitle: "Privacidad por diseño",
    description: "Principios de privacy by design.",
    date: "20-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Ethical hacking",
    subtitle: "Hacking ético",
    description: "Fundamentos de hacking ético.",
    date: "21-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Bug bounty programs",
    subtitle: "Programas recompensas",
    description: "Participación en programas de bug bounty.",
    date: "24-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Vulnerability disclosure",
    subtitle: "Divulgación vulnerabilidades",
    description: "Proceso de divulgación responsable.",
    date: "25-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Secure coding practices",
    subtitle: "Código seguro",
    description: "Prácticas de codificación segura.",
    date: "26-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Code signing",
    subtitle: "Firma de código",
    description: "Importancia y proceso de firma de código.",
    date: "27-11-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Supply chain security",
    subtitle: "Seguridad cadena suministro",
    description: "Seguridad en dependencias y bibliotecas.",
    date: "28-11-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Dependency scanning",
    subtitle: "Escaneo dependencias",
    description: "Herramientas para escanear vulnerabilidades.",
    date: "01-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Static code analysis",
    subtitle: "Análisis estático",
    description: "Herramientas de análisis estático de código.",
    date: "02-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Dynamic code analysis",
    subtitle: "Análisis dinámico",
    description: "Técnicas de análisis dinámico de código.",
    date: "03-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Threat modeling",
    subtitle: "Modelado de amenazas",
    description: "Identificación y mitigación de amenazas.",
    date: "04-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Risk assessment",
    subtitle: "Evaluación de riesgos",
    description: "Metodologías de evaluación de riesgos.",
    date: "05-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Security awareness",
    subtitle: "Concienciación seguridad",
    description: "Importancia de la concienciación en seguridad.",
    date: "08-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Phishing awareness",
    subtitle: "Prevención phishing",
    description: "Identificación y prevención de phishing.",
    date: "09-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Social engineering",
    subtitle: "Ingeniería social",
    description: "Comprensión de ataques de ingeniería social.",
    date: "10-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Incident response plan",
    subtitle: "Plan respuesta incidentes",
    description: "Creación de plan de respuesta a incidentes.",
    date: "11-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Business continuity",
    subtitle: "Continuidad del negocio",
    description: "Planificación de continuidad del negocio.",
    date: "12-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Disaster recovery drills",
    subtitle: "Simulacros recuperación",
    description: "Realización de simulacros de recuperación.",
    date: "15-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Crisis communication",
    subtitle: "Comunicación crisis",
    description: "Estrategias de comunicación en crisis.",
    date: "16-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Stakeholder management",
    subtitle: "Gestión stakeholders",
    description: "Manejo de relaciones con stakeholders.",
    date: "17-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Project management basics",
    subtitle: "Fundamentos gestión proyectos",
    description: "Principios básicos de gestión de proyectos.",
    date: "18-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Agile at scale",
    subtitle: "Agile escalado",
    description: "Frameworks ágiles para grandes organizaciones.",
    date: "19-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "SAFe framework",
    subtitle: "Scaled Agile Framework",
    description: "Introducción al framework SAFe.",
    date: "22-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "LeSS framework",
    subtitle: "Large Scale Scrum",
    description: "Aplicación de Scrum a gran escala.",
    date: "23-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Nexus framework",
    subtitle: "Scrum escalado",
    description: "Framework Nexus para equipos Scrum.",
    date: "24-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Product ownership",
    subtitle: "Rol Product Owner",
    description: "Responsabilidades del Product Owner.",
    date: "26-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Product roadmap",
    subtitle: "Hoja de ruta producto",
    description: "Creación de roadmaps de producto.",
    date: "29-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Feature prioritization",
    subtitle: "Priorización features",
    description: "Técnicas de priorización de características.",
    date: "30-12-2025",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "User research",
    subtitle: "Investigación usuarios",
    description: "Métodos de investigación de usuarios.",
    date: "31-12-2025",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "User personas",
    subtitle: "Personas de usuario",
    description: "Creación de personas efectivas.",
    date: "02-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Customer journey mapping",
    subtitle: "Mapeo viaje cliente",
    description: "Técnicas de customer journey mapping.",
    date: "05-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "UX design basics",
    subtitle: "Fundamentos UX",
    description: "Principios básicos de diseño UX.",
    date: "06-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "UI design principles",
    subtitle: "Principios diseño UI",
    description: "Principios fundamentales de diseño de interfaces.",
    date: "07-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Design systems",
    subtitle: "Sistemas de diseño",
    description: "Creación y mantenimiento de design systems.",
    date: "08-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Wireframing",
    subtitle: "Prototipado básico",
    description: "Técnicas de wireframing para interfaces.",
    date: "09-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Prototyping",
    subtitle: "Creación prototipos",
    description: "Herramientas y técnicas de prototipado.",
    date: "12-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Usability testing",
    subtitle: "Pruebas usabilidad",
    description: "Realización de pruebas de usabilidad.",
    date: "13-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "A/B testing design",
    subtitle: "Testing diseño",
    description: "Pruebas A/B para decisiones de diseño.",
    date: "14-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Conversion optimization",
    subtitle: "Optimización conversión",
    description: "Técnicas de optimización de conversión.",
    date: "15-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Growth hacking",
    subtitle: "Crecimiento rápido",
    description: "Estrategias de growth hacking.",
    date: "16-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Viral loops",
    subtitle: "Crecimiento viral",
    description: "Diseño de mecanismos de crecimiento viral.",
    date: "19-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Retention strategies",
    subtitle: "Estrategias retención",
    description: "Técnicas para retener usuarios.",
    date: "20-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Churn analysis",
    subtitle: "Análisis abandono",
    description: "Análisis y reducción de churn.",
    date: "21-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Customer feedback loops",
    subtitle: "Feedback clientes",
    description: "Establecimiento de ciclos de feedback.",
    date: "22-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Net Promoter Score",
    subtitle: "NPS",
    description: "Medición y mejora del NPS.",
    date: "23-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Customer satisfaction",
    subtitle: "Satisfacción cliente",
    description: "Medición de satisfacción del cliente.",
    date: "26-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Support systems",
    subtitle: "Sistemas de soporte",
    description: "Implementación de sistemas de soporte.",
    date: "27-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Chatbots",
    subtitle: "Asistentes automáticos",
    description: "Desarrollo de chatbots para soporte.",
    date: "28-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI and Machine Learning intro",
    subtitle: "IA y ML",
    description: "Introducción a IA y Machine Learning.",
    date: "29-01-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "ML algorithms",
    subtitle: "Algoritmos ML",
    description: "Algoritmos básicos de Machine Learning.",
    date: "30-01-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Neural networks",
    subtitle: "Redes neuronales",
    description: "Fundamentos de redes neuronales.",
    date: "02-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Deep learning",
    subtitle: "Aprendizaje profundo",
    description: "Introducción al deep learning.",
    date: "03-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Natural Language Processing",
    subtitle: "Procesamiento lenguaje",
    description: "Fundamentos de NLP.",
    date: "04-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Computer Vision",
    subtitle: "Visión por computador",
    description: "Introducción a Computer Vision.",
    date: "05-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI ethics",
    subtitle: "Ética en IA",
    description: "Consideraciones éticas en IA.",
    date: "06-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Bias in AI",
    subtitle: "Sesgos en IA",
    description: "Identificación y mitigación de sesgos.",
    date: "09-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "AI explainability",
    subtitle: "IA explicable",
    description: "Importancia de la explicabilidad en IA.",
    date: "10-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "AI governance",
    subtitle: "Gobernanza IA",
    description: "Frameworks de gobernanza para IA.",
    date: "11-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Blockchain basics",
    subtitle: "Fundamentos blockchain",
    description: "Introducción a tecnología blockchain.",
    date: "12-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Smart contracts",
    subtitle: "Contratos inteligentes",
    description: "Desarrollo de smart contracts.",
    date: "13-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Web3 introduction",
    subtitle: "Web descentralizada",
    description: "Fundamentos de Web3.",
    date: "16-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Emerging technologies",
    subtitle: "Tecnologías emergentes",
    description: "Panorama de tecnologías emergentes.",
    date: "17-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Future of development",
    subtitle: "Futuro del desarrollo",
    description: "Tendencias futuras en desarrollo de software.",
    date: "18-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  },
  {
    title: "Career planning",
    subtitle: "Planificación carrera",
    description: "Estrategias de planificación de carrera.",
    date: "19-02-2026",
    colorImage: require("../assets/images/yellowImg.png")
  },
  {
    title: "Lifelong learning",
    subtitle: "Aprendizaje permanente",
    description: "Importancia del aprendizaje continuo.",
    date: "20-02-2026",
    colorImage: require("../assets/images/greenImg.png")
  }
];