/* Contenido de los proyectos.
   Para cambiar una imagen, reemplaza el archivo en /img o su nombre aquí.
   Para agregar videos a la ficha: videos: [{ video: 'img/mi-clip.mp4', alt: 'Descripción', pie: 'Título' }] */

const PROYECTOS = [
  {
    titulo: 'NEXUS IA',
    tipo: 'datos',
    resumen: 'Asistente de inteligencia artificial que crea documentos, diapositivas, páginas web, música y código, con voz y avatar 3D.',
    problema: 'Reunir en una sola aplicación web distintas tareas de creación con IA.',
    enfoque: 'Integra modelos de lenguaje mediante APIs y usa Supabase para los datos y la base de conocimiento que consulta el asistente. El código es privado.',
    etiquetas: ['Next.js', 'TypeScript', 'Supabase', 'IA / LLM'],
    imagenes: [
      { src: 'nexus-ia-portada', alt: 'Nexus, el personaje 3D del asistente', pie: 'Portada', portada: true },
      { src: 'nexus-ia-inicio', alt: 'Pantalla principal de Nexus en computador y celular, con su personaje en 3D', pie: 'Inicio con avatar 3D y voz' },
      { src: 'nexus-ia-paginas', alt: 'Editor de una página web de panadería en computador y celular', pie: 'Editor de páginas web' },
      { src: 'nexus-ia-diapositivas', alt: 'Diapositiva con un organigrama y el guion en el celular', pie: 'Diapositivas con guion' },
      { src: 'nexus-ia-musica', alt: 'Estudio de música con las secciones de una canción', pie: 'Estudio de música' },
      { src: 'nexus-ia-chat', alt: 'Chat donde Nexus entrega una página web y una presentación', pie: 'Chat que entrega archivos' }
    ]
  },
  {
    titulo: 'NEXUS, un videojuego para aprender a programar',
    tipo: 'software',
    ajuste: 'centro',
    resumen: 'Proyecto de grado en desarrollo: aventura 3D con tres héroes, misiones y enemigos inspirados en errores de código.',
    problema: 'Practicar programación con ejercicios integrados a una experiencia de juego.',
    enfoque: 'El proyecto combina el videojuego en Unity con una plataforma educativa complementaria en React.',
    etiquetas: ['Unity', 'C#', 'React'],
    videos: [{ video: 'img/nexus-aldea.mp4', alt: 'Recorrido por la aldea y una misión', pie: 'Video: recorrido por la aldea' }, { video: 'img/nexus-vuelo.mp4', alt: 'Vuelo sobre el bosque en un ave de colores', pie: 'Video: exploración en vuelo' }],
    imagenes: [
      { src: 'nexus-portada', alt: 'Kael, uno de los héroes de NEXUS, en la pradera', pie: 'Portada', portada: true },
      { src: 'nexus-kael', alt: 'Pantalla de inicio con Kael junto a una fogata y el menú', pie: 'Pantalla de inicio' },
      { src: 'nexus-gato', alt: 'Kael montado sobre un gato gigante en el bosque', pie: 'Kael sobre su montura' },
      { src: 'nexus-portal-errores', alt: 'Kael frente a un portal rojo del que salen enemigos', pie: 'Portal de errores' },
      { src: 'nexus-vuelo', alt: 'El jugador vuela sobre un ave de colores encima del bosque', pie: 'Exploración en vuelo' },
      { src: 'nexus-campamento', alt: 'El jugador y su mascota junto a una cabaña, con un personaje de sombrero morado', pie: 'Misión de la compuerta' },
      { src: 'nexus-aldea', alt: 'El jugador camina por la aldea hacia el Maestro Ardan', pie: 'Misión en la aldea' },
      { src: 'nexus-exploracion', alt: 'Un mago recorre una pradera rodeada de árboles', pie: 'Exploración de la pradera' }
    ]
  },
  {
    titulo: 'GODRANK',
    tipo: 'software',
    resumen: 'Videojuego de héroes y villanos en desarrollo: mundo abierto en tercera persona, con vuelo, combate y eventos mundiales.',
    problema: 'Construir un mundo abierto grande, con historia, clima y combate, como proyecto individual.',
    enfoque: 'La lógica está en C++ sobre Unreal Engine 5.9 y dividida por temas. Un montador importa los modelos y construye el nivel a partir de un archivo con el plano del mapa. El código es privado mientras avanza el desarrollo.',
    etiquetas: ['Unreal Engine 5.9', 'C++', '3D'],
    imagenes: [
      { src: 'godrank-portada', alt: 'Portada de GODRANK con dos héroes y un villano', pie: 'Portada', portada: true },
      { src: 'godrank-bosque', alt: 'El héroe frente a un portal de piedra en un bosque de árboles rojos', pie: 'Captura del juego: Bosque del Nexo' },
      { src: 'godrank-cumbres', alt: 'El héroe en la nieve frente a un castillo', pie: 'Captura del juego: Cumbres Heladas' },
      { src: 'godrank-vespera', alt: 'Avenida con luces de neón bajo la lluvia', pie: 'Vista previa: lluvia en Véspera' },
      { src: 'godrank-coloso', alt: 'Un gigante oscuro al fondo de la calle de un pueblo', pie: 'Vista previa: el Coloso' }
    ]
  },
  {
    titulo: 'Tienda de Coco',
    tipo: 'software',
    resumen: 'Tienda en línea del negocio familiar de coco: pedidos desde el celular, pago por Nequi o en efectivo y panel de administración.',
    problema: 'Recibir pedidos desde el celular y tener ventas, inventario y cuentas en un solo lugar.',
    enfoque: 'El cliente pide sin crear cuenta y sigue su pedido, y la tienda evita pedidos duplicados cuando la señal es mala. El panel maneja pedidos, inventario, precios, gastos y ventas por mes. Usa JavaScript sin frameworks y Supabase como servidor, con pruebas automáticas.',
    etiquetas: ['JavaScript', 'HTML', 'CSS', 'Supabase'],
    sitio: ['Ver tienda', 'https://janierhub.github.io/coco/'],
    imagenes: [
      { src: 'coco-portada', alt: 'Playa con palmeras y cocos, y la tienda abierta en un celular', pie: 'Portada', portada: true },
      { src: 'coco-celular', alt: 'Dos pantallas de la tienda: inicio y pasos para pedir', pie: 'La tienda en el celular' }
    ]
  },
  {
    titulo: 'Nómina Fácil',
    tipo: 'software',
    resumen: 'Cinco calculadoras gratuitas para estimar liquidación laboral, prima, cesantías, vacaciones y horas extra en Colombia.',
    problema: 'Entender y estimar prestaciones y recargos sin depender de una hoja de cálculo ni crear una cuenta.',
    enfoque: 'Separé la interfaz del motor de cálculo en JavaScript y agregué pruebas con Node.js. Los montos se estiman en el navegador, sin backend ni registro. El sitio está desplegado en Vercel.',
    etiquetas: ['HTML', 'CSS', 'JavaScript'],
    sitio: ['Probar en Vercel', 'https://nomina-facil-psi.vercel.app/'],
    codigo: 'https://github.com/JanierHub/nomina-facil',
    imagenes: [
      { src: 'nomina-facil-portada', alt: 'Portada de Nómina Fácil con el resultado de una liquidación', pie: 'Portada', portada: true },
      { src: 'nomina-facil-1-inicio', alt: 'Página de inicio de Nómina Fácil con la lista de calculadoras', pie: 'Inicio' },
      { src: 'nomina-facil-2-liquidacion', alt: 'Calculadora de liquidación con el total a recibir y su desglose', pie: 'Liquidación de contrato' },
      { src: 'nomina-facil-3-prima', alt: 'Calculadora de prima de servicios con el resultado del semestre', pie: 'Prima de servicios' },
      { src: 'nomina-facil-4-horas-extra', alt: 'Calculadora de horas extra y recargos con el total a pagar', pie: 'Horas extra y recargos' }
    ]
  },
  {
    titulo: 'JF Herramientas',
    tipo: 'software',
    resumen: 'Calculadora de notas universitarias y generador de cuentas de cobro imprimibles o guardables como PDF.',
    problema: 'Resolver dos tareas cotidianas de estudiantes y trabajadores independientes desde el navegador.',
    enfoque: 'Calcula la nota definitiva, lo que falta para aprobar y el promedio ponderado por créditos. El generador convierte montos a letras y prepara una cuenta de cobro para imprimir o guardar como PDF.',
    etiquetas: ['HTML', 'CSS', 'JavaScript'],
    sitio: ['Abrir herramientas', 'https://janierhub.github.io/'],
    codigo: 'https://github.com/JanierHub/JanierHub.github.io',
    imagenes: [
      { src: 'jf-herramientas-portada', alt: 'Portada de JF Herramientas con una cuenta de cobro y un resultado de notas', pie: 'Portada', portada: true },
      { src: 'jf-herramientas-1-inicio', alt: 'Página de inicio de JF Herramientas', pie: 'Inicio' },
      { src: 'jf-herramientas-2-notas', alt: 'Calculadora de notas con el acumulado y la nota que falta para aprobar', pie: 'Calculadora de notas' },
      { src: 'jf-herramientas-3-promedio', alt: 'Promedio ponderado del semestre por créditos', pie: 'Promedio del semestre' },
      { src: 'jf-herramientas-4-cuenta-de-cobro', alt: 'Formulario y vista previa de una cuenta de cobro con datos de ejemplo', pie: 'Cuenta de cobro' }
    ]
  },
  {
    titulo: 'Juegos JF',
    tipo: 'software',
    resumen: 'Cuatro juegos en español: Palabra del día, 2048, Trivia de Colombia y Memoria.',
    problema: 'Ofrecer juegos cortos que se puedan abrir desde el celular o el computador sin instalar nada.',
    enfoque: '2048 tiene controles táctiles y conserva el récord. La trivia selecciona diez preguntas de cultura colombiana por partida. Cada juego funciona en una página independiente.',
    etiquetas: ['HTML5', 'CSS', 'JavaScript'],
    sitio: ['Jugar en línea', 'https://janierhub.github.io/juegos/'],
    codigo: 'https://github.com/JanierHub/juegos',
    imagenes: [
      { src: 'juegos-jf-portada', alt: 'Portada de Juegos JF con 2048, memoria y palabra del día', pie: 'Portada', portada: true },
      { src: 'juegos-jf-1-palabra-del-dia', alt: 'Palabra del día con tres intentos y letras de colores', pie: 'Palabra del día' },
      { src: 'juegos-jf-2-2048', alt: 'Partida de 2048 con fichas de varios valores', pie: '2048' },
      { src: 'juegos-jf-3-trivia', alt: 'Pregunta de la trivia sobre la independencia de Colombia', pie: 'Trivia de Colombia' },
      { src: 'juegos-jf-4-memoria', alt: 'Juego de memoria con parejas de frutas descubiertas', pie: 'Memoria' }
    ]
  },
  {
    titulo: 'Finanzas JF',
    tipo: 'software',
    resumen: 'Simuladores de crédito, rendimiento de CDT y 4×1000 para Colombia.',
    problema: 'Estimar costos y rendimientos con distintos montos y plazos antes de comparar opciones.',
    enfoque: 'El simulador de crédito convierte la tasa efectiva anual en cuota mensual y arma la tabla de amortización. La herramienta de CDT permite ajustar la retención, y la de 4×1000 estima el gravamen.',
    etiquetas: ['HTML', 'CSS', 'JavaScript'],
    sitio: ['Abrir simuladores', 'https://janierhub.github.io/finanzas/'],
    codigo: 'https://github.com/JanierHub/finanzas',
    imagenes: [
      { src: 'finanzas-jf-portada', alt: 'Portada de Finanzas JF con los simuladores de crédito y CDT', pie: 'Portada', portada: true },
      { src: 'finanzas-jf-2-credito', alt: 'Simulador de crédito con la cuota mensual y la tabla de amortización', pie: 'Simulador de crédito' },
      { src: 'finanzas-jf-3-cdt', alt: 'Calculadora de CDT con la ganancia neta después de retención', pie: 'Calculadora de CDT' },
      { src: 'finanzas-jf-4-4x1000', alt: 'Calculadora del 4×1000 con el impuesto de un retiro', pie: 'Calculadora 4×1000' },
      { src: 'finanzas-jf-1-inicio', alt: 'Página de inicio de Finanzas JF', pie: 'Inicio' }
    ]
  },
  {
    titulo: 'Horizonte',
    tipo: 'software',
    resumen: 'Prototipo de simulador de ahorro voluntario, metas y cesantías para Colombia.',
    problema: 'Mostrar cuánto se puede acumular con el ahorro y las cesantías, y cuánto guardar al mes para llegar a una meta.',
    enfoque: 'El motor de cálculo está separado de la interfaz y tiene 21 pruebas unitarias. Las rentabilidades son supuestos editables: es una demostración, no un producto de una entidad financiera.',
    etiquetas: ['JavaScript', 'SVG', 'Pruebas unitarias'],
    sitio: ['Ver demo', 'https://janierhub.github.io/horizonte-simulador/'],
    codigo: 'https://github.com/JanierHub/horizonte-simulador',
    imagenes: [
      { src: 'horizonte-portada', alt: 'Portada de Horizonte con la proyección del ahorro', pie: 'Portada', portada: true },
      { src: 'horizonte-proyeccion', alt: 'Proyección de ahorro a veinte años con tres perfiles de inversión', pie: 'Proyección del ahorro' },
      { src: 'horizonte-meta', alt: 'Cálculo del aporte mensual para la cuota inicial de una vivienda', pie: 'Mi meta' },
      { src: 'horizonte-cesantias', alt: 'Cálculo de cesantías e intereses del año', pie: 'Cesantías' }
    ]
  },
  {
    titulo: 'Red social universitaria',
    tipo: 'software',
    resumen: 'App con noticias, publicaciones, calendario, horario, tutorías y alertas para la comunidad universitaria.',
    problema: 'Reunir la comunicación del campus y las herramientas académicas en una sola app.',
    enfoque: 'Incluye un tutorial de uso y módulos para consultar tutorías, organizar el horario e informarse desde el celular.',
    etiquetas: ['React Native', 'Expo', 'Ktor'],
    codigo: 'https://github.com/JanierHub/kon-privacidad-frontend',
    imagenes: [
      { src: 'campus-cubierta', alt: 'Portada de Kon-Privacidad con las pantallas de inicio y horario', pie: 'Portada', portada: true },
      { src: 'campus-portada', alt: 'Pantallas de horario semanal y alertas de la app', pie: 'Horario y alertas' }
    ]
  },
  {
    titulo: 'MiPymes Kennedy',
    tipo: 'software',
    resumen: 'Sistema de gestión operativa y financiera para micro, pequeñas y medianas empresas de la localidad de Kennedy.',
    problema: 'Centralizar el seguimiento de clientes, pedidos, inventario y finanzas del negocio.',
    enfoque: 'El panel resume indicadores de operación. Desde allí se accede a pedidos, alertas de stock, flujo de caja y reportes.',
    etiquetas: ['Aplicación web', 'Gestión operativa', 'Finanzas'],
    imagenes: [
      { src: 'mipymes-portada', alt: 'Portada de MiPymes Kennedy con el panel de gestión', pie: 'Portada', portada: true },
      { src: 'mipymes-panel', alt: 'Panel con clientes, pedidos pendientes, alertas de inventario y balance mensual', pie: 'Panel de gestión' },
      { src: 'mipymes-pedidos', alt: 'Vista de pedidos con filtros por estado y búsqueda', pie: 'Gestión de pedidos' },
      { src: 'mipymes-caja', alt: 'Flujo de caja con ingresos, egresos y balance', pie: 'Flujo de caja' }
    ]
  },
  {
    titulo: 'Restaurant Orders',
    tipo: 'datos',
    resumen: 'Panel de ventas, rentabilidad, comportamiento de clientes y horarios de mayor demanda.',
    problema: 'Encontrar horarios de mayor demanda y dar seguimiento a los indicadores del restaurante.',
    enfoque: 'El archivo de Power BI incluye un resumen ejecutivo y una página de análisis de ventas, con filtros por mes, día, horario y categoría.',
    etiquetas: ['Power BI', 'Excel', 'Analítica de datos'],
    imagenes: [
      { src: 'restaurante-portada', alt: 'Portada de Restaurant Orders con el tablero de Power BI', pie: 'Portada', portada: true },
      { src: 'restaurante-resumen', alt: 'Tablero con ingreso diario, ticket promedio, pedidos y horas valle', pie: 'Resumen ejecutivo' },
      { src: 'restaurante-ventas', alt: 'Reporte con ingresos por fecha y franja, y platos más vendidos', pie: 'Análisis de ventas' }
    ]
  },
  {
    titulo: 'Detección de cuentas sospechosas',
    tipo: 'datos',
    ajuste: 'completa',
    resumen: 'Procesamiento y análisis de transacciones para identificar operaciones que ameriten revisión.',
    problema: 'Organizar datos transaccionales y priorizar señales para revisión.',
    enfoque: 'La arquitectura Medallón separa la ingestión, la limpieza y el análisis. Los gráficos de la sustentación muestran resultados con datos sintéticos de AMLSim.',
    etiquetas: ['Big Data', 'Redes neuronales', 'Arquitectura Medallón'],
    imagenes: [
      { src: 'deteccion-portada', alt: 'Portada de detección de cuentas sospechosas con las curvas del modelo', pie: 'Portada', portada: true },
      { src: 'deteccion-curvas', alt: 'Curvas ROC y precisión-recall de la red densa con datos sintéticos', pie: 'Curvas ROC y precisión-recall' },
      { src: 'deteccion-limpieza', alt: 'Cuentas y transacciones antes y después de la limpieza', pie: 'Limpieza de transacciones, de Bronce a Plata' }
    ]
  },
  {
    titulo: 'Infraestructura y redes',
    tipo: 'infra',
    ajuste: 'completa',
    resumen: 'Configuración de servidores, servicios de red y entornos virtualizados.',
    problema: 'Conectar clientes virtuales y comprobar la comunicación entre equipos.',
    enfoque: 'Las capturas muestran una topología de laboratorio y dos pruebas de conectividad en Cisco Packet Tracer.',
    etiquetas: ['Linux', 'Cisco', 'DHCP', 'VirtualBox'],
    imagenes: [
      { src: 'redes-portada', alt: 'Portada de infraestructura y redes con una topología', pie: 'Portada', portada: true },
      { src: 'redes-topologia', alt: 'Cuatro switches conectados en anillo con un equipo en cada uno', pie: 'Topología en Cisco Packet Tracer' },
      { src: 'redes-ping', alt: 'Dos pruebas de ping exitosas, sin paquetes perdidos', pie: 'Pruebas de conectividad' }
    ]
  }
];
