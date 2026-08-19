export type Lesson = {
  title: string;
  minutes: number;
  goals: string[];
  body: string[];
  example?: { label: string; code: string };
  practice: string;
  takeaway: string;
};

export const curriculum: Record<string, Lesson[]> = {
  "python-data": [
    {
      title: "Fundamentos y pensamiento de datos",
      minutes: 20,
      goals: [
        "Diferenciar dato, información y decisión",
        "Hacer una pregunta de negocio antes de abrir Excel",
        "Identificar una métrica útil para una pyme de Manta",
      ],
      body: [
        "Un dashboard bonito no sirve si no responde una pregunta. En empresas de la costa —pesca, comercio, turismo, logística— la pregunta suele ser concreta: ¿qué producto se vendió menos esta semana? ¿qué ruta llegó tarde? ¿qué cliente dejó de comprar?",
        "El ciclo de una analista junior es: 1) preguntar, 2) ubicar la fuente (Excel, sistema, WhatsApp, factura), 3) limpiar, 4) calcular, 5) mostrar, 6) recomendar. HERORA te entrena en ese orden, no al revés.",
        "Un dato es un registro (fecha, kilos, dólares). Información es ese dato comparado (esta semana vs la anterior). Decisión es lo que hace la empresa con eso (pedir menos inventario, llamar a un cliente, cambiar un horario).",
        "Antes de cualquier herramienta, escribe en una frase: “Quiero saber X para que Y pueda hacer Z”. Si no puedes escribirla, todavía no estás lista para abrir Python.",
      ],
      example: {
        label: "Pregunta bien hecha",
        code: "Quiero saber qué 5 productos bajaron más en ventas\nesta semana vs la anterior, para que compras\najuste el pedido del muelle.",
      },
      practice:
        "Elige un negocio que conozcas (tienda, restaurante, ferretería, pesquera). Escribe 3 preguntas que una analista podría responder con una tabla de ventas. No uses jerga: usa el idioma del negocio.",
      takeaway: "Primero la pregunta. Después la herramienta.",
    },
    {
      title: "Excel para análisis",
      minutes: 30,
      goals: [
        "Ordenar y filtrar una tabla sin romperla",
        "Usar TABLA, SUMAR.SI y un gráfico simple",
        "Detectar filas vacías y duplicados",
      ],
      body: [
        "Excel sigue siendo la puerta de entrada en la mayoría de pymes ecuatorianas. Si no puedes defender un análisis en una hoja, Power BI no te va a salvar.",
        "Convierte el rango en Tabla (Ctrl+T). Así los filtros, totales y gráficos se actualizan cuando entra un mes nuevo. Nombra las columnas sin tildes raras ni espacios dobles: fecha, producto, cantidad, total_usd.",
        "SUMAR.SI y CONTAR.SI responden el 70% de las preguntas junior: total por producto, número de facturas, ventas por ciudad. Un gráfico de barras ordenado de mayor a menor comunica más que un pie chart de 12 colores.",
        "Limpieza mínima: quita filas vacías, unifica “manta / Manta / MANTA”, y no mezcles texto en columnas numéricas. Eso, en entrevistas, se llama “criterio”.",
      ],
      example: {
        label: "Fórmula",
        code: "=SUMAR.SI(productos, \"Camarón 40/50\", ventas)",
      },
      practice:
        "Crea una hoja con 15 filas de ventas inventadas (producto, ciudad, total). Calcula el total por ciudad y un ranking de productos. Exporta un PDF de una sola página como si se lo entregaras a una gerenta.",
      takeaway: "Una tabla limpia vale más que diez gráficos decorativos.",
    },
    {
      title: "SQL",
      minutes: 35,
      goals: [
        "Leer SELECT, WHERE, GROUP BY",
        "Unir dos tablas con JOIN",
        "Traducir una pregunta de negocio a consulta",
      ],
      body: [
        "SQL es el idioma de las bases de datos. No memorizas magia: describes qué filas quieres. SELECT es “muéstrame”, FROM es “de esta tabla”, WHERE es “solo si”, GROUP BY es “agrúpame”.",
        "Ejemplo costeño: una tabla ventas y una tabla clientes. Para saber cuánto compró cada cliente en Manta, unes por cliente_id y filtras ciudad = 'Manta'. Eso es un JOIN, no un misterio.",
        "Errores junior típicos: olvidar el WHERE y bajar 2 millones de filas; agrupar mal y duplicar totales; usar SELECT * en producción. Pide solo las columnas que vas a usar.",
        "En entrevistas te van a pedir: “top 10 productos del último mes”. Eso es WHERE fecha, GROUP BY producto, SUM(total), ORDER BY, LIMIT 10.",
      ],
      example: {
        label: "Consulta",
        code: "SELECT producto, SUM(total_usd) AS ventas\nFROM ventas\nWHERE ciudad = 'Manta'\n  AND fecha >= '2026-01-01'\nGROUP BY producto\nORDER BY ventas DESC\nLIMIT 10;",
      },
      practice:
        "Escribe en un bloc de notas (aún sin base de datos) la consulta SQL que respondería: “¿cuántas facturas y cuántos dólares se facturaron por mes en 2025?”. Revisa que tenga GROUP BY del mes.",
      takeaway: "SQL no es código de moda. Es cómo se piden datos con precisión.",
    },
    {
      title: "Python para datos",
      minutes: 35,
      goals: [
        "Cargar un CSV con pandas",
        "Filtrar, agrupar y exportar un resumen",
        "Nombrar variables como una profesional",
      ],
      body: [
        "Python entra cuando Excel se queda corto: archivos grandes, repetición semanal, unir varias fuentes. pandas es la librería. Un DataFrame es una tabla.",
        "El flujo mínimo: import pandas as pd → read_csv → info/head → filtrar → groupby → to_csv o to_excel. Si haces eso limpio, ya eres útil en un equipo junior.",
        "Nombres claros: ventas_manta, no df2. Fechas con pd.to_datetime. Nulos: decide si los rellenas, los dejas o los reportas. No los borres en silencio.",
        "No necesitas ser científica de datos para el primer empleo. Necesitas un notebook o script que otra persona pueda correr y entender.",
      ],
      example: {
        label: "pandas",
        code: "import pandas as pd\nventas = pd.read_csv('ventas.csv')\nventas['fecha'] = pd.to_datetime(ventas['fecha'])\nresumen = (\n  ventas[ventas.ciudad == 'Manta']\n  .groupby('producto')['total_usd']\n  .sum()\n  .sort_values(ascending=False)\n)\nprint(resumen.head(10))",
      },
      practice:
        "Descarga cualquier CSV (puedes crear uno). Cárgalo en Python, filtra una ciudad y exporta un Excel de resumen. Sube el archivo a una carpeta de GitHub aunque sea privada al inicio.",
      takeaway: "Un script que se puede volver a correr > un análisis que solo vive en tu laptop.",
    },
    {
      title: "Power BI",
      minutes: 30,
      goals: [
        "Modelar hecho + dimensión",
        "Crear 3 visuals que respondan una pregunta",
        "Publicar una página que una gerenta entienda en 10 segundos",
      ],
      body: [
        "Power BI no es “poner gráficas”. Es modelar: una tabla de hechos (ventas) y dimensiones (producto, fecha, cliente). Si mezclas todo en una sola hoja, el modelo miente.",
        "Una página ejecutiva tiene: 1 KPI grande (ventas del mes), 1 comparación (vs mes anterior), 1 desglose (por producto o ciudad), 1 filtro de fecha. Nada más en la primera hoja.",
        "Colores: uno o dos, no arcoíris. Títulos que son frases (“El camarón 40/50 cayó 18%”) no etiquetas (“Gráfico 1”).",
        "En Ecuador muchas empresas ya piden Power BI junior. Tu ventaja HERORA es conectar el modelo a una pregunta de negocio real, no a un tutorial genérico de YouTube.",
      ],
      practice:
        "Boceta en papel la primera página de un reporte para una comercializadora de Manta. Escribe el título de cada visual como una frase que afirma algo.",
      takeaway: "El reporte habla en idioma de negocio, no en idioma de herramienta.",
    },
    {
      title: "Estadística aplicada",
      minutes: 25,
      goals: [
        "Usar promedio, mediana y % de cambio sin confundirlos",
        "Desconfiar de una muestra pequeña",
        "Explicar una caída sin inventar causalidad",
      ],
      body: [
        "Promedio se deja llevar por extremos (un cliente enorme). Mediana cuenta “el del medio”. En ingresos o ticket, a menudo la mediana es más honesta.",
        "Porcentaje de cambio: (ahora - antes) / antes. Si antes era 0, no dividas: dilo. Si una ciudad tiene 3 facturas, no proclames una “tendencia”.",
        "Correlación no es causa. Si sube el turismo y suben las ventas de helado, el clima o la temporada pueden explicar ambos. En una entrevista, decir “puede estar asociado” es más senior que inventar una historia.",
      ],
      practice:
        "Toma dos números de un negocio imaginario (ventas enero vs febrero). Calcula el % de cambio y escribe una frase cautelosa de 2 líneas para WhatsApp a tu jefa.",
      takeaway: "La estadística junior es humildad numérica.",
    },
    {
      title: "Proyecto con dataset real",
      minutes: 45,
      goals: [
        "Entregar un mini caso: pregunta, datos, hallazgo, recomendación",
        "Dejar un README de 10 líneas",
      ],
      body: [
        "El proyecto HERORA no es “hice un notebook”. Es un entregable que una empresa de Manabí podría abrir el lunes.",
        "Estructura: carpeta /datos, /notebooks o /scripts, /reporte (PDF de 1-2 páginas), README. El README dice qué pregunta respondiste, de dónde salieron los datos y cómo correrlo.",
        "Hallazgo + recomendación: “Las ventas de X cayeron 22% en Portoviejo; recomiendo revisar stock y precio vs competidor local”. Sin recomendación, es un gráfico huérfano.",
      ],
      practice:
        "Arma el esqueleto de carpetas de tu proyecto aunque los datos aún sean de práctica. Escribe el README hoy.",
      takeaway: "Un proyecto se entrega, no se “tiene en la laptop”.",
    },
    {
      title: "Portafolio y Demo Day",
      minutes: 25,
      goals: [
        "Contar el proyecto en 90 segundos",
        "Dejar GitHub y LinkedIn coherentes",
      ],
      body: [
        "Pitch: problema (20s), lo que hiciste (40s), hallazgo (20s), qué te gustaría hacer en la empresa (10s). Ensayalo en voz alta.",
        "GitHub: un README con captura del dashboard. LinkedIn: titular “Data Analyst junior | Python · SQL · Power BI | Manta”. No pongas “experta” si estás empezando: la honestidad vende más en junior.",
        "Demo Day HERORA es práctica de entrevista. Lleva una pregunta para la empresa: “¿qué decisión tomarían si vieran este KPI cada lunes?”.",
      ],
      practice:
        "Grábate 90 segundos con el celular contando tu proyecto. Si te trabas, reescribe el pitch en viñetas y vuelve a grabar.",
      takeaway: "El portafolio es una conversación, no un museo de certificados.",
    },
  ],
  "frontend-react": [
    {
      title: "HTML/CSS",
      minutes: 30,
      goals: ["Estructura semántica", "Layout con flexbox", "Formulario accesible"],
      body: [
        "HTML no es diseño: es significado. Un botón es <button>, un enlace es <a>, un título no es un div grande. Eso importa para accesibilidad y para SEO.",
        "CSS: empieza móvil. Flexbox resuelve el 80% de alineaciones. Espaciado consistente (8px, 16px, 24px) se ve más profesional que valores al azar.",
        "Contraste: texto oscuro sobre crema, como HERORA. Nunca gris claro sobre blanco. Una mujer que usa la web en el bus tiene que poder leerlo.",
      ],
      example: {
        label: "Estructura",
        code: "<header>…</header>\n<main>\n  <h1>Vacante Data Junior</h1>\n  <form>…</form>\n</main>",
      },
      practice: "Construye una página de una sola vacante: título, empresa, 3 requisitos y un botón Postular. Sin JavaScript.",
      takeaway: "Si el HTML está bien, React después duele menos.",
    },
    {
      title: "JavaScript",
      minutes: 35,
      goals: ["Variables y funciones", "Arrays y objetos", "El DOM para un formulario"],
      body: [
        "JavaScript hace la página interactiva. const para lo que no cambia, let para lo que sí. Funciones pequeñas: una función, una responsabilidad.",
        "Los datos de una vacante son un objeto: { titulo, empresa, skills }. Una lista de vacantes es un array. map recorre. filter elige. Eso es el mismo pensamiento que usarás en React.",
        "Validar un formulario: si el correo no tiene @, no envíes. Muestra el error junto al campo, no en un alert de 1999.",
      ],
      example: {
        label: "Filtro",
        code: "const junior = vacantes.filter(v => v.tipo === 'Junior')",
      },
      practice: "Haz un array de 3 vacantes y una función que las filtre por ciudad 'Manta'. Imprímelo en consola.",
      takeaway: "JS junior es datos + funciones, no copiar animaciones.",
    },
    {
      title: "Git/GitHub",
      minutes: 25,
      goals: ["commit con mensaje claro", "push a GitHub", "README de un proyecto"],
      body: [
        "Git es la memoria del trabajo. Un commit no es “update”: es “agrega filtro de ciudad en empleos”. Las empresas miran eso.",
        "Flujo: git status, git add, git commit, git push. Rama main protegida. No subas .env ni claves.",
        "GitHub es tu portafolio técnico. Un repo vacío con 40 certificados PDF no convence. Un repo con README y 3 commits limpios sí.",
      ],
      practice: "Crea un repo herora-practica, súbelo y pega el enlace en tu perfil HERORA.",
      takeaway: "Si no está en GitHub, para el empleador no existe.",
    },
    {
      title: "React",
      minutes: 40,
      goals: ["Componentes", "props", "estado de un filtro"],
      body: [
        "React parte la UI en piezas. Una tarjeta de empleo es un componente. Recibe props (título, empresa) y pinta. El padre tiene la lista.",
        "useState guarda lo que cambia: el texto del buscador, si el menú móvil está abierto. No dupliques estado en cinco lugares.",
        "Un error junior es meter fetch y 200 líneas en un solo archivo. Separa: datos, UI, página.",
      ],
      example: {
        label: "Componente",
        code: "function JobCard({ title, company }) {\n  return <article><h2>{title}</h2><p>{company}</p></article>\n}",
      },
      practice: "Convierte tu página de vacantes en un componente JobCard reutilizado 3 veces.",
      takeaway: "React es composición, no un archivo gigante.",
    },
    {
      title: "TypeScript",
      minutes: 25,
      goals: ["Tipar una vacante", "Evitar undefined en producción"],
      body: [
        "TypeScript pone contrato a tus datos. type Job = { id: string; title: string; skills: string[] }. Si te olvidas un campo, el editor grita antes que la usuaria.",
        "En HERORA tipamos Job, Course, HeroraAccount. Eso es lo que espera un equipo junior decente en 2026.",
      ],
      practice: "Crea type Vacante y úsalo en tu array. Rompe un campo a propósito y mira el error.",
      takeaway: "Los tipos son documentación que no se desactualiza.",
    },
    {
      title: "Proyecto final",
      minutes: 45,
      goals: ["Una app desplegada", "Rutas y un formulario que funciona"],
      body: [
        "El proyecto no es un tutorial clon de Netflix. Es algo que una pyme usaría: directorio de vacantes, registro a un taller, menú de restaurante con pedido por WhatsApp.",
        "Despliega en Vercel. Una URL pública cambia la conversación de “lo tengo local” a “ábrelo en el celular”.",
      ],
      practice: "Publica una versión 0.1 aunque esté fea. Luego mejora. El orden importa.",
      takeaway: "Hecho y en internet vence perfecto y escondido.",
    },
    {
      title: "Portafolio",
      minutes: 20,
      goals: ["3 proyectos con captura y stack", "Enlaces que abren"],
      body: [
        "Cada proyecto: problema, tu rol, stack, enlace. Nada de “página web” sin contexto. “Portal de vacantes junior para Manta, Next.js + Clerk”.",
      ],
      practice: "Escribe en un doc los 3 proyectos que vas a mostrar, aunque uno aún esté a medias.",
      takeaway: "El portafolio selecciona, no descarga toda tu carpeta.",
    },
    {
      title: "Mock interviews",
      minutes: 25,
      goals: ["Explicar un componente en voz alta", "Preguntas que tú haces"],
      body: [
        "Te van a pedir que expliques useState o un JOIN. Habla como a una compañera: qué problema resuelve, un ejemplo, un error común.",
        "Pregunta tú: “¿cómo hacen code review?”. Eso señala que quieres un equipo, no solo un sueldo.",
      ],
      practice: "Ensayo de 3 minutos: explica qué es un componente React a alguien no técnico de tu familia.",
      takeaway: "La entrevista es una demo de cómo piensas.",
    },
  ],
  "ia-aplicada": [
    {
      title: "Qué es y qué no es la IA",
      minutes: 20,
      goals: ["Separar automatización, ML y chatbots", "No vender magia"],
      body: [
        "IA no es un espíritu en la máquina. Es software que encuentra patrones o genera texto/imagen a partir de datos. Un if/else no es IA. Un modelo que predice deserción de clientes, sí puede serlo.",
        "En Ecuador se abusa de la palabra. Tu valor junior es decir: “esto se resuelve con una regla, una planilla o un modelo. Recomiendo X porque Y”.",
        "ChatGPT no “sabe” tu pesquera. Alucina. Tú eres responsable de verificar números y de no pegar datos personales de clientas en un chat público.",
      ],
      practice: "Lista 3 problemas de un negocio local. Marca cuáles necesitan un modelo y cuáles una tabla bien hecha.",
      takeaway: "La profesional de IA primero elige no usarla cuando no hace falta.",
    },
    {
      title: "Python para IA",
      minutes: 30,
      goals: ["Entorno virtual", "Cargar datos", "No copiar notebooks a ciegas"],
      body: [
        "Mismo Python que en datos. Añades librerías con criterio. Un entorno virtual evita el “en mi máquina sí jala”.",
        "Separa datos de código. Un CSV de calidad de agua no se mezcla con secretos de API.",
      ],
      practice: "Crea un entorno virtual e instala pandas. Corre un script que imprima la cantidad de filas de un CSV.",
      takeaway: "Reproducible o no es un proyecto, es un recuerdo.",
    },
    {
      title: "Datos y sesgos",
      minutes: 25,
      goals: ["Ver quién falta en el dataset", "Cuidar decisiones que afectan personas"],
      body: [
        "Si entrenas con datos solo de un barrio o solo de hombres, el modelo replica ese mundo. En empleo y crédito esto hace daño real.",
        "Pregunta: ¿quién no está en la tabla? ¿el dato es consentimiento o vigilancia? HERORA no forma a nadie para armar sistemas opacos sobre comunidades.",
      ],
      practice: "Describe un sesgo posible si predices “buen talento” solo con universidades privadas de Quito.",
      takeaway: "El sesgo no es un tema “ético extra”. Es un error de producto.",
    },
    {
      title: "APIs de modelos",
      minutes: 30,
      goals: ["Llamar una API con clave segura", "Diseñar un prompt con contexto"],
      body: [
        "Hoy muchas junior jobs de IA son: conectar una API, dar contexto, validar la salida, guardar logs. No entrenar GPT desde cero.",
        "La clave va en .env, nunca en GitHub. El prompt incluye rol, datos permitidos y formato de salida (JSON, viñetas).",
      ],
      example: {
        label: "Prompt útil",
        code: "Eres analista junior. Resume este CSV de ventas de Manta\nen 5 viñetas para una gerenta. No inventes cifras.",
      },
      practice: "Escribe un prompt que genere preguntas de entrevista para Data Analyst junior en Ecuador. Pruébalo y tacha lo que alucine.",
      takeaway: "Tú diseñas la tarea. El modelo ejecuta un borrador.",
    },
    {
      title: "Proyecto aplicado",
      minutes: 40,
      goals: ["Un prototipo local: acuicultura, turismo o comercio"],
      body: [
        "Ejemplo NubeCamarón: alertar si un sensor de agua sale de rango. Eso puede ser un umbral (regla) más un resumen generado. No hace falta una red neuronal de cine.",
        "Entrega: problema, dato, enfoque, límite (qué no hace), demo de 2 minutos.",
      ],
      practice: "Redacta el one-pager de tu prototipo: problema, usuaria, dato, demo, riesgos.",
      takeaway: "Un prototipo honesto gana a una IA ficticia.",
    },
    {
      title: "Pitch técnico",
      minutes: 20,
      goals: ["Hablar a negocio y a técnico en el mismo pitch"],
      body: [
        "Primera frase: el problema. Segunda: lo que construiste. Tercera: evidencia. Cuarta: lo que falta. Nunca empieces por “usé un transformer”.",
      ],
      practice: "Pitch de 60 segundos grabado. Si tu tía no entiende la primera frase, reescribe.",
      takeaway: "Si no se entiende, no se contrata.",
    },
  ],
  "cyber-fundamentals": [
    {
      title: "Linux",
      minutes: 30,
      goals: ["Moverte en terminal", "Permisos básicos", "Leer logs"],
      body: [
        "El SOC y el cloud viven en Linux. cd, ls, cat, grep, chmod. No eres “hacker” por usar Kali de fondo de pantalla: eres útil si encuentras un error en un log.",
        "Permisos: quién puede leer, escribir, ejecutar. Un archivo .env con permisos abiertos es un incidente esperando.",
      ],
      example: {
        label: "Comandos",
        code: "ls -la\ncd /var/log\ngrep -i error syslog",
      },
      practice: "En WSL o una VM, crea una carpeta, un archivo y lista permisos. Anota qué significa cada columna de ls -la.",
      takeaway: "La terminal es un lugar de trabajo, no un adorno.",
    },
    {
      title: "Networking",
      minutes: 30,
      goals: ["IP, DNS, HTTP vs HTTPS", "Puertos comunes"],
      body: [
        "Sin redes no hay ciberseguridad. IP es la dirección, DNS traduce nombres, HTTPS cifra en tránsito. Puerto 443 es web segura, 22 es SSH.",
        "Un ataque de phishing a una colaboradora de Manta no “rompe el firewall”: engaña a una persona. La red y el humano son el mismo sistema.",
      ],
      practice: "Explica a una compañera no técnica qué diferencia hay entre HTTP y HTTPS en una frase.",
      takeaway: "Primero el mapa de la red, después las herramientas de moda.",
    },
    {
      title: "Security Fundamentals",
      minutes: 25,
      goals: ["CIA: confidencialidad, integridad, disponibilidad", "MFA y menor privilegio"],
      body: [
        "Confidencialidad: que no lea quien no debe. Integridad: que no se altere. Disponibilidad: que el servicio siga. Un ransomware pega a las tres.",
        "MFA, contraseñas de gestor, no reutilizar claves de Facebook en el correo de la empresa. Eso ya te pone por encima de mucha operación real.",
      ],
      practice: "Activa MFA en GitHub y en tu correo. Documenta el paso en tu bitácora HERORA.",
      takeaway: "Lo básico bien hecho es el 80% del trabajo junior.",
    },
    {
      title: "Ethical Hacking",
      minutes: 30,
      goals: ["Permiso por escrito", "Reconocimiento pasivo vs activo", "Reportar sin humillar"],
      body: [
        "Sin autorización, no es ética: es delito. HERORA no enseña a meterse a sistemas ajenos. Enseña a pensar como atacante para defender, en laboratorios propios.",
        "Un hallazgo se reporta: impacto, pasos, evidencia, remediación. Tono profesional. Nada de “pwned” en un informe para una pyme.",
      ],
      practice: "Escribe la plantilla de un hallazgo (título, severidad, impacto, cómo reproducir, cómo arreglar).",
      takeaway: "La ética no es el capítulo final. Es la regla 1.",
    },
    {
      title: "SOC básico",
      minutes: 30,
      goals: ["Qué es un ticket", "Triaje", "Escalar a tiempo"],
      body: [
        "Un SOC mira alertas, no películas de hackers. Junior: leer, clasificar falso positivo vs incidente, documentar, escalar.",
        "Una alerta de login a las 3 a.m. desde otro país puede ser VPN o compromiso. Preguntas, no pánico. Bitácora con hora y acción.",
      ],
      practice: "Inventa 3 alertas y clasifícalas: ignorar, investigar, escalar. Justifica en una línea cada una.",
      takeaway: "El SOC junior es criterio y escritura, no solo herramientas.",
    },
    {
      title: "Proyecto",
      minutes: 35,
      goals: ["Hardening mínimo de una cuenta o un servidor de práctica"],
      body: [
        "Proyecto realista: checklist de endurecimiento (MFA, usuarios, updates, backups) para una pyme de 8 personas. Entregable en PDF de 3 páginas.",
      ],
      practice: "Arma el checklist con 10 ítems priorizados (crítico / medio / luego).",
      takeaway: "Seguridad que no se puede operar, no se adopta.",
    },
    {
      title: "Certificación interna",
      minutes: 20,
      goals: ["Qué certificar después (Security+, algo de cloud)"],
      body: [
        "HERORA Verified es práctica evaluada, no un PDF comprado. Luego, según tu ruta: fundamentos de seguridad, cloud, o un CTF legal de práctica.",
      ],
      practice: "Elige UNA certificación futura y escribe por qué, no cinco.",
      takeaway: "Una credencial con práctica detrás > diez badges vacíos.",
    },
    {
      title: "Demo Day",
      minutes: 20,
      goals: ["Presentar hallazgos sin tecnicismos innecesarios"],
      body: [
        "A una gerenta: riesgo en dinero y reputación, no en CVE poetry. “Si esta cuenta se filtra, pueden vaciar el correo de clientes”.",
      ],
      practice: "Traduce un hallazgo técnico a 3 frases de negocio.",
      takeaway: "Quien explica el riesgo, lidera la remediación.",
    },
  ],
};

export function getLessons(slug: string): Lesson[] {
  return curriculum[slug] ?? [];
}

export function getLesson(slug: string, index: number): Lesson | null {
  return getLessons(slug)[index] ?? null;
}

export function recommendedCourse(area?: string, goal?: string) {
  if (area === "Ciberseguridad") return "cyber-fundamentals";
  if (area === "Inteligencia Artificial") return "ia-aplicada";
  if (area === "Programación") return "frontend-react";
  if (goal?.includes("empleo") || area === "Data Science") return "python-data";
  return "python-data";
}
