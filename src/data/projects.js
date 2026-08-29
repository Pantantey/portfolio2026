const projects = [
  {
    id: "genshin-info.site",
    title: "Genshin-info.site",
    description: `Plataforma web independiente para consultar y analizar información de Genshin Impact. 
    Incluye una base de datos de elementos del juego, herramientas interactivas y funcionalidades para importar y procesar información relacionada con las cuentas de los jugadores. 
    El proyecto combina desarrollo frontend, procesamiento de datos, integración de APIs/recursos externos y diseño de interfaces orientadas a la experiencia del usuario..
    `,
    link: "https://genshin-info.site",
    images: [
      "/img/genshininfo1.png",
      "/img/genshininfo2.png",
      "/img/genshininfo3.png",
      "/img/genshininfo4.png"
    ]
  },
  {
    id: "myRPGCharacter",
    title: "My RPG Character",
    description: `Este proyecto es una aplicación móvil desarrollada con React Native y Expo, diseñada para gestionar personajes de rol de forma sencilla y personalizada.
La aplicación incluye una galería de personajes donde el usuario puede crear tantos como desee. Cada personaje tiene un nombre y una imagen, ambos modificables en cualquier momento.
Cada personaje cuenta con atributos como nivel, vida, mana, experiencia y oro. Al subir de nivel, el personaje obtiene puntos para distribuir en sus estadísticas, y la vida y el mana regresan al máximo.
En la ventana de estadísticas se pueden repartir los puntos disponibles obtenidos tras cada nivel. Dependiendo de la estadística que se aumente, puede incrementarse la vida, el mana o el tipo de daño de las habilidades del personaje.
La ventana de habilidades muestra el nombre, descripción, daño y coste de mana de cada habilidad. El daño aumenta según los puntos otorgados a las estadísticas del tipo de habilidad correspondiente.
Al usar una habilidad, el mana se resta automáticamente y la aplicación regresa a la ventana de inicio.
    `,
    link: "https://drive.google.com/drive/folders/1pty9HuGtfLzBL7VOkv2OMOAaj_iWQYyA?usp=sharing",
    images: [
      "/img/MyRPGCharacter1.jpg",
      "/img/MyRPGCharacter2.jpg",
      "/img/MyRPGCharacter3.jpg",
      "/img/MyRPGCharacter4.jpg"
    ]
  },
  {
    id: "myLolRandomizer",
    title: "My Lol Randomizer",
    description: `Sitio web para obtener un campeón de League of leyends random para una o varias personas, además de información sobre el campeón e historias de los mismos sobre una temática en específico. 
Si te interesa saber cómo funciona algún campeon en específico sin tener que leer tanto texto, en esta página te resumo sus habilidades para que puedas entenderlo en cuestion de segundos. Este sitio fue creado usando React y Tailwind CSS.
    `,
    link: "https://my-lol-randomizer.vercel.app/",
    images: [
      "/img/randomizer.png",
      "/img/randomizer1.png"
    ]
  },
  {
    id: "generador",
    title: "Generador de PDF",
    description: `El proyecto consiste en una aplicación de escritorio para Windows desarrollada con Electron, orientada a la generación automatizada de títulos en formato PDF.
La aplicación permite cargar una imagen base como plantilla y un archivo Excel con información como nombre, apellidos, cédula y teléfono.
A partir de estos datos, el sistema genera múltiples PDFs personalizados de forma rápida y precisa. Luego, los archivos se almacenan en una carpeta definida por el usuario y se suben a Google Drive.
El sistema compara los nombres de los archivos con los registros del Excel para identificar correctamente cada documento y preparar su envío automático mediante WhatsApp.
Este flujo reduce significativamente el tiempo de trabajo, minimiza errores y ofrece una solución eficiente con una interfaz intuitiva.

    `,
    link: "https://drive.google.com/drive/folders/10GLSV-2yhIrwiHLNnL9XUOFmmBjjNG6X?usp=sharing",
    images: [
      "/img/Generador1.png",
      "/img/generador2.png",
      "/img/generador3.png"
    ]
  },
  {
    id: "wink",
    title: "Wink App",
    description: `Desarrollé una aplicación móvil multiplataforma con React Native enfocada en simplificar transacciones financieras.
La app ofrece una interfaz intuitiva y fluida, compatible con Android e iOS, incluyendo navegación eficiente y gestión de transacciones.
Se conecta con AWS DynamoDB para almacenar datos como balances, historial y contactos frecuentes, garantizando seguridad y escalabilidad.
Además, utiliza AWS Lambda para procesar transacciones, validar datos y actualizar balances en tiempo real.
Este proyecto integra frontend móvil y backend en la nube, logrando una solución completa, eficiente y escalable.
    `,
    images: [
      "/img/wink1.png",
      "/img/wink2.png",
      "/img/wink3.png",
      "/img/wink4.png"
    ]
  },
  {
    id: "etk-music",
    title: "ETK Music",
    description: `Esta fue la empresa en la cual realicé la práctica profesional de la universidad. 
ETK Music se encarga de realizar transmisiones en vivo utilizando Amazon Web Services (AWS).
Durante mi pasantía, formé parte del equipo encargado de AWS. Mi trabajo consistió en aprender los procesos manuales que se realizaban para preparar la infraestructura antes de cada evento.
Una vez dominé estos procesos, se me solicitó automatizarlos utilizando CloudFormation. Fue una experiencia muy satisfactoria, ya que logré optimizar completamente el flujo de trabajo.
Aunque inicialmente surgieron algunos errores debido a la curva de aprendizaje, con pruebas constantes logré solucionarlos. En el último mes de la práctica, el equipo utilizó mi template sin presentar errores.
    `,
    images: [
      "/img/etk music.png",
      "/img/aws_logo_smile_1200x630.png",
      "/img/cloudformation.png"
    ]
  },
  {
    id: "rocket-chat",
    title: "Rocket Chat AWS",
    description: `Implementé un servidor de Rocket.Chat en AWS, permitiendo que cualquier usuario pueda registrarse y acceder desde cualquier dispositivo con conexión a Internet.
También es posible configurar un dominio personalizado para mejorar la accesibilidad y la imagen profesional del sistema.
Desarrollé un template de CloudFormation que automatiza la creación de la instancia y la instalación de Rocket.Chat. Solo es necesario crear un par de llaves y ejecutar el template para tener el servidor listo en pocos minutos.
Rocket.Chat es una plataforma de comunicación open source similar a Slack o Discord, que permite mensajería en tiempo real, envío de archivos y colaboración en equipo.
El uso de AWS permite alta disponibilidad, escalabilidad y un rendimiento óptimo, adaptándose fácilmente al crecimiento de usuarios.
    `,
    images: [
      "/img/rocket chat.png",
      "/img/rocket.png",
      "/img/aws_logo_smile_1200x630.png"
    ]
  },
  {
    id: "tourism-web",
    title: "Tourism Web",
    description: `Este proyecto fue desarrollado junto a compañeros de la universidad y consiste en una página web para compartir fotografías de lugares turísticos.
Los usuarios pueden subir imágenes de ciudades, playas o zonas rurales, con el objetivo de inspirar a otras personas a descubrir nuevos destinos.
La plataforma incluye una galería general y un ranking con las mejores fotografías por categoría.
Además, los usuarios autenticados pueden publicar nuevos lugares ingresando un nombre, categoría e imagen.
    `,
    images: [
      "/img/tourism1.png",
      "/img/tourism2.png",
      "/img/tourism3-2.png"
    ]
  },
  {
    id: "esteOeste",
    title: "EsteOeste",
    description: `Este juego está centrado en la ciencia y presenta escenarios inspirados en la naturaleza, representando distintos ecosistemas.
Las preguntas abarcan temas como biología, ecología y geografía, y pueden modificarse fácilmente desde un archivo de texto.
El objetivo es responder correctamente para avanzar, pero en lugar de seleccionar una opción, el jugador debe mover un personaje hasta la respuesta correcta dentro de un límite de tiempo.
Trabajé en la programación del personaje, diseño de escenarios, lógica de interacción y sistema de ranking.
El juego fue desarrollado en Unity con C# durante un semestre universitario, dirigido a estudiantes jóvenes.
    `,
    images: [
      "/img/este1.png",
      "/img/este2.png",
      "/img/este3-1.png",
    ]
  }
]

export default projects