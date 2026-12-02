/**
 * Fragmento de texto dentro de un parrafo o item de lista. Un string es texto
 * plano; el objeto marca negrita, cursiva o link (href interno o externo).
 */
export type BlogInline = string | { text: string; bold?: boolean; italic?: boolean; href?: string }

/** Bloque del cuerpo del articulo, en el orden y jerarquia del documento original. */
export type BlogBlock =
  | { type: "p"; content: BlogInline[] }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: BlogInline[][] }

export type BlogPost = {
  id: number
  title: string
  excerpt: string
  category: string
  image: string
  /** Fecha legible para mostrar, ej "28 Abr 2026". No la usa el structured data. */
  date: string
  /** ISO-8601. Es la que alimenta datePublished del JSON-LD y lastModified del sitemap. */
  dateISO: string
  /** ISO-8601 de la ultima edicion de fondo. Si falta, se asume dateISO. */
  updatedISO?: string
  readTime: string
  featured: boolean
  slug: string
  /**
   * Handles de Shopify de los productos que trata el articulo. Es el primer
   * escalon de getRelatedPosts.
   *
   * PLACEHOLDER: los handles de abajo son los del catalogo de respaldo
   * (lib/fallback-products.ts), no estan confirmados contra la tienda real.
   * Verificar en Shopify antes de publicar.
   */
  productHandles?: string[]
  /**
   * Deporte del articulo. Se compara contra `productType` de Shopify, que hoy usa
   * "Spikeball" para roundnet. Sin valor, el articulo cuenta como de marca.
   */
  sport?: string
  /** Cuerpo del articulo. El titulo (H1) va aparte en `title`. */
  content: BlogBlock[]
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "¿Spikeball o roundnet? La misma red, dos nombres y una confusión chilena",
    excerpt: "Spikeball o roundnet: es el mismo juego. De dónde sale cada palabra, cómo se usan en Chile y por qué importa antes de comprar tu primer set.",
    category: "Guías",
    // PLACEHOLDER: imagen reutilizada del blog anterior, reemplazar por una propia del articulo.
    image: "/images/blog-1.jpg",
    date: "1 Dic 2026",
    dateISO: "2026-12-01",
    readTime: "4 min",
    featured: true,
    slug: "spikeball-o-roundnet",
    productHandles: ["set-de-roundnet-nexus-pro"],
    sport: "Spikeball",
    content: [
      { type: "p", content: ["Si te invitaron a \"jugar spikeball\" en la playa y después alguien te habló de un torneo de \"roundnet\", tranquilo: es el mismo juego. La misma red redonda, la misma pelota amarilla, los mismos 2 contra 2 girando en 360 grados. Solo cambia el nombre, y en Chile los usamos casi como sinónimos."] },
      { type: "p", content: ["Aquí te contamos de dónde sale cada palabra, cómo se usan hoy en el país y por qué conviene saber la diferencia antes de comprar tu primer set."] },
      { type: "h2", text: "Una marca que se volvió el nombre del deporte" },
      { type: "p", content: ["Spikeball es una marca registrada y roundnet es el nombre del deporte. La confusión nace porque durante años la marca fue casi la única forma de jugarlo."] },
      { type: "h3", text: "Qué es Spikeball y qué es roundnet" },
      { type: "p", content: ["El juguetero estadounidense Jeff Knurek inventó el juego en 1989 y lo vendió como Spikeball, pero no pegó y desapareció de las tiendas. En 2008, Chris Ruder fundó Spikeball Inc. en Chicago, mejoró el equipo y lo relanzó. Desde ahí el juego explotó en playas, parques y universidades."] },
      { type: "p", content: ["Con el crecimiento llegaron otros fabricantes, clubes y federaciones, y la comunidad adoptó ", { text: "roundnet", bold: true }, " para hablar del deporte sin nombrar a una empresa. Hoy el organismo internacional se llama International Roundnet Federation (IRF)."] },
      { type: "ul", items: [
        [{ text: "Spikeball", bold: true }, ": la marca que relanzó el juego y fabrica sus sets."],
        [{ text: "Roundnet", bold: true }, ": el deporte, sin importar con qué set se juegue."],
      ] },
      { type: "h3", text: "Otras marcas que se comieron su categoría" },
      { type: "p", content: ["En Chile lo hacemos todo el tiempo. Pedimos ", { text: "Confort", bold: true }, " y queremos papel higiénico, compramos ", { text: "Plumavit", bold: true }, " cuando buscamos poliestireno expandido y pegamos con ", { text: "Scotch", bold: true }, " aunque la cinta sea de otra marca."] },
      { type: "p", content: ["Cuando una marca llega primero y se instala fuerte, su nombre termina reemplazando al de la categoría. Con el spikeball pasó exactamente eso."] },
      { type: "h2", text: "Cómo se usa cada palabra en Chile hoy" },
      { type: "p", content: ["En Chile, \"spikeball\" es la palabra de la calle y \"roundnet\" es la del deporte organizado. Las dos conviven y nadie te va a corregir por usar una u otra."] },
      { type: "h3", text: "Lo que dicen los jugadores, los clubes y las tiendas" },
      { type: "p", content: ["La mayoría conoció el juego como spikeball: en la playa, en un paseo de curso o en el patio de la universidad. Por eso es el término que más se escucha y el que más se busca en internet."] },
      { type: "p", content: ["Los clubes y quienes entrenan seguido prefieren roundnet, porque hablan del deporte y no de un producto. Las tiendas usan las dos: \"spikeball\" para que la gente las encuentre y \"roundnet\" para nombrar la categoría."] },
      { type: "h3", text: "Qué término usa la competencia organizada" },
      { type: "p", content: ["En competencia, el nombre oficial es roundnet. Así lo usan el reglamento de la IRF, la federación Roundnet Chile y clubes como Roundnet Santiago. En las bases, el ranking y los resultados vas a leer roundnet, porque es un nombre neutral que admite cualquier set aprobado."] },
      { type: "h2", text: "Por qué la diferencia importa al momento de comprar" },
      { type: "p", content: ["La palabra que buscas define lo que encuentras. \"Spikeball\" apunta a la marca; \"roundnet\" puede llevarte a cualquier fabricante."] },
      { type: "h3", text: "Set de marca y set genérico no son lo mismo" },
      { type: "p", content: ["Un set genérico puede verse igual en la foto y cambiar en lo que no se ve: la tensión de la red, la resistencia de las patas o el rebote de la pelota. No todo lo genérico es malo, pero \"spikeball\" en el título de un producto no garantiza que sea un Spikeball. Antes de pagar, revisa la marca real del set y quién lo vende."] },
      { type: "p", content: ["Para jugar con amigos basta un set básico de buena marca. Si quieres entrenar o competir, busca tensión ajustable y pelotas de repuesto."] },
      { type: "h2", text: "Juega roundnet con Nexus" },
      { type: "p", content: ["Digas spikeball o roundnet, lo importante es que juegues. En Nexus Sports llevamos más de 10 años haciendo crecer este deporte en Chile, de la playa a los torneos, junto a clubes como Roundnet Santiago y la federación Roundnet Chile."] },
      { type: "p", content: ["En ", { text: "nexussports.cl", href: "/" }, " vas a encontrar sets para partir, pelotas de repuesto y todo lo que necesitas para armar tu primera cancha. Y si ya juegas, súmate a la comunidad: siempre hay alguien buscando pareja para un partido."] },
      { type: "p", content: [{ text: "Where New Sports Connect.", bold: true }] },
    ],
  },
  {
    id: 2,
    title: "Moverse jugando: por qué el deporte al aire libre te hace bien aunque no compitas",
    excerpt: "Por qué el deporte al aire libre le hace bien a tu cuerpo y a tu cabeza, por qué no necesitas competir y cómo convertirlo en un panorama con amigos.",
    category: "Tips",
    // PLACEHOLDER: imagen reutilizada del blog anterior, reemplazar por una propia del articulo.
    image: "/images/blog-2.jpg",
    date: "1 Dic 2026",
    dateISO: "2026-12-01",
    readTime: "4 min",
    featured: false,
    slug: "deporte-al-aire-libre-beneficios",
    content: [
      { type: "p", content: ["Piensa en la última vez que corriste detrás de una pelota sin mirar el reloj. Probablemente te reíste, te cansaste y no pensaste ni un segundo en \"hacer ejercicio\". Eso también es moverse, y cuenta tanto como una hora de gimnasio."] },
      { type: "p", content: ["En este artículo te contamos por qué el deporte al aire libre le hace bien a tu cuerpo y a tu cabeza, por qué no necesitas competir para aprovecharlo y cómo convertirlo en un panorama con tus amigos."] },
      { type: "h2", text: "Chile se mueve poco (y no es por falta de ganas)" },
      { type: "p", content: ["Más de la mitad de los chilenos no hace actividad física regular. No es un problema de flojera: es de rutina, tiempo y costumbre."] },
      { type: "h3", text: "Lo que dicen los números" },
      { type: "p", content: ["La OMS recomienda que los adultos acumulen entre 150 y 300 minutos de actividad moderada a la semana, y que niños y adolescentes sumen 60 minutos al día. En Chile estamos lejos:"] },
      { type: "ul", items: [
        ["El 51,2% de la población mayor de 15 años es sedentaria, y la cifra subió respecto de 2015-2016 (Encuesta Nacional de Calidad de Vida y Salud 2023-2024)."],
        ["Entre las mujeres, el sedentarismo llega al 57,6%."],
        ["Solo el 26,4% de los niños, niñas y adolescentes cumple la recomendación de la OMS (Encuesta Nacional de Actividad Física y Deporte 2024)."],
      ] },
      { type: "h3", text: "Por qué cuesta tanto partir" },
      { type: "p", content: ["La falta de tiempo aparece año tras año como la principal razón para no moverse. A eso se suma una idea que pesa: que hacer deporte significa entrenar en serio, pagar un gimnasio o competir. Si eso no te motiva, es fácil quedarse en el sillón."] },
      { type: "h2", text: "Lo que pasa en tu cuerpo y tu cabeza cuando juegas afuera" },
      { type: "p", content: ["Moverte al aire libre suma dos beneficios a la vez: el del ejercicio y el del entorno. Y no necesitas una rutina para obtenerlos."] },
      { type: "h3", text: "Beneficios físicos sin contar repeticiones" },
      { type: "p", content: ["Un partido de roundnet, una pichanga o una tarde lanzando un frisbee tienen piques, saltos, giros y cambios de ritmo. Eso trabaja el corazón, las piernas, la coordinación y los reflejos, igual que un entrenamiento. La OMS lo resume en una idea simple: toda la actividad física cuenta, y cualquier movimiento es mejor que ninguno."] },
      { type: "h3", text: "El aire libre también entrena la mente" },
      { type: "p", content: ["Los estudios que comparan ejercicio en la naturaleza con ejercicio bajo techo encuentran que al aire libre la gente lo disfruta más y se siente mejor después. Un ensayo de la Universidad de Copenhague publicado en 2025 concluyó que hacer ejercicio en entornos verdes da beneficios mentales mucho mayores que hacerlo en la ciudad o en un gimnasio. Sus autores proponen algo fácil: cambiar una sesión semanal bajo techo por 30 minutos al aire libre."] },
      { type: "h2", text: "Jugar sin competir también cuenta" },
      { type: "p", content: ["No necesitas un ranking, un árbitro ni un trofeo para que el deporte te haga bien. Muchas veces, sacar la competencia de la ecuación es justo lo que hace que la gente vuelva."] },
      { type: "h3", text: "El juego como motivación" },
      { type: "p", content: ["Cuando juegas, te mueves porque quieres ganar el punto, no porque toca. El cansancio pasa a segundo plano y el tiempo se va volando. Eso ayuda a sostener el hábito: un programa que usó sobre todo actividades recreativas al aire libre logró mejoras de salud similares a uno bajo techo, pero con mayor adherencia de los participantes."] },
      { type: "h3", text: "Moverse en grupo" },
      { type: "p", content: ["El deporte casual también es un panorama social. Te junta con amigos, con la familia o con gente nueva del parque. Y la compañía pesa: en Chile, después de la iniciativa propia, los amigos son la principal razón por la que la gente adopta hábitos deportivos. Si tu grupo juega, es mucho más fácil que tú también lo hagas."] },
      { type: "h2", text: "Cómo convertir el movimiento en panorama" },
      { type: "p", content: ["La clave es dejar de pensar en \"hacer ejercicio\" y empezar a pensar en \"juntarse a jugar\". Con eso, moverse deja de ser una obligación y pasa a ser el plan del fin de semana."] },
      { type: "h3", text: "Qué necesitas para partir" },
      { type: "ul", items: [
        [{ text: "Un juego que se arme rápido", bold: true }, ", para no perder la tarde instalando cosas."],
        [{ text: "Un lugar cerca", bold: true }, ": la plaza del barrio, el patio o la playa sirven igual."],
        [{ text: "Agua, bloqueador y gorro", bold: true }, ", sobre todo en verano."],
        [{ text: "Un grupo", bold: true }, ", aunque sea de dos. Lo demás se arma solo."],
      ] },
      { type: "h2", text: "Juega con Nexus" },
      { type: "p", content: ["En Nexus Sports creemos que el mejor ejercicio es el que no se siente como obligación. Por eso llevamos más de 10 años acercando deportes nuevos a Chile, empezando por el roundnet: un juego que cabe en una mochila, se arma en dos minutos y funciona igual en la playa, el parque o el patio del colegio."] },
      { type: "p", content: ["En ", { text: "nexussports.cl", href: "/" }, " encuentras todo para partir. Arma tu grupo, busca un pedazo de pasto y sal a jugar. El resultado del partido es lo de menos."] },
      { type: "p", content: [{ text: "Where New Sports Connect.", bold: true }] },
    ],
  },
  {
    id: 3,
    title: "Deportes alternativos: qué son y por qué cada vez más gente los juega en Chile",
    excerpt: "Qué define a los deportes alternativos, cuáles ya se juegan en Chile y cómo elegir con cuál partir.",
    category: "Guías",
    // PLACEHOLDER: imagen reutilizada del blog anterior, reemplazar por una propia del articulo.
    image: "/images/blog-3.jpg",
    date: "1 Dic 2026",
    dateISO: "2026-12-01",
    readTime: "4 min",
    featured: false,
    slug: "deportes-alternativos-chile",
    content: [
      { type: "p", content: ["En Chile crecimos con fútbol, y para muchos el deporte se reduce a eso o al gimnasio. Pero en parques, playas y universidades están apareciendo otros juegos: redes redondas en el pasto, discos volando de un lado a otro y paletas que suenan distinto a las de playa."] },
      { type: "p", content: ["Son los deportes alternativos. En este artículo te contamos qué los define, cuáles ya se juegan en el país y cómo elegir con cuál partir."] },
      { type: "h2", text: "Qué hace \"alternativo\" a un deporte" },
      { type: "p", content: ["Un deporte alternativo es uno que está fuera del circuito tradicional y que casi siempre se puede jugar sin club, sin cancha oficial y sin años de práctica. No hay una definición única, pero la mayoría comparte cuatro rasgos:"] },
      { type: "ul", items: [
        [{ text: "Se aprende rápido.", bold: true }, " En 10 o 15 minutos ya estás jugando un partido de verdad."],
        [{ text: "Necesita poco equipo.", bold: true }, " Un set, una pelota o un disco, y listo."],
        [{ text: "Se juega en cualquier lugar.", bold: true }, " Pasto, arena, patio o una cancha que ya existe."],
        [{ text: "Es mixto y abierto.", bold: true }, " Juegan hombres y mujeres juntos, de distintas edades y niveles."],
      ] },
      { type: "p", content: ["Eso los hace ideales para quien quiere moverse sin entrar a una liga ni comprometerse con un entrenamiento formal."] },
      { type: "h2", text: "Los que ya se juegan en Chile" },
      { type: "p", content: ["No son modas lejanas: varios ya tienen comunidad, torneos y hasta federación en el país."] },
      { type: "h3", text: "Roundnet" },
      { type: "p", content: ["Dos contra dos alrededor de una red redonda a la altura del tobillo, sin lados ni cancha fija: se juega en 360 grados. En Chile lo conocemos también como spikeball, tiene federación propia, Roundnet Chile, y clubes como Roundnet Santiago que organizan torneos durante el año."] },
      { type: "h3", text: "Ultimate frisbee" },
      { type: "p", content: ["Es un deporte de equipo sin contacto que se juega con un disco y sin árbitros: los propios jugadores hacen cumplir las reglas, incluso en un Mundial. Ese código de juego limpio se llama ", { text: "spirit of the game", italic: true }, ". Se juega siete contra siete, y en su formato mixto cada equipo combina hombres y mujeres. En Chile lo organiza la Asociación Chilena de Ultimate, miembro de la federación mundial desde 2015."] },
      { type: "h3", text: "Pickleball" },
      { type: "p", content: ["Mezcla de tenis, pádel y bádminton, con paletas y una pelota perforada. Es el que más rápido crece: según la Federación Pickleball Chile, las reservas de cancha subieron 154% en el último año. En 2026, el equipo chileno trajo 14 medallas del Mundial en Vietnam."] },
      { type: "h2", text: "Por qué están creciendo" },
      { type: "p", content: ["Los deportes alternativos crecen porque calzan con cómo queremos movernos hoy: sin barreras de entrada y con gente alrededor."] },
      { type: "ul", items: [
        [{ text: "Se comparten en redes.", bold: true }, " Una jugada de roundnet o un pase largo de ultimate se ven increíbles en video. Mucha gente los descubre en Instagram o TikTok antes que en una cancha."],
        [{ text: "La comunidad es parte del juego.", bold: true }, " Los torneos suelen ser abiertos, mixtos y con buena onda. Llegas sin conocer a nadie y te vas con grupo para el próximo fin de semana."],
        [{ text: "Hay ganas de algo distinto.", bold: true }, " No todos se sienten cómodos en una pichanga competitiva o en la sala de máquinas. Estos deportes abren otra puerta."],
        [{ text: "Son baratos de partir.", bold: true }, " No necesitas arrendar una cancha cada semana ni comprar un equipo completo."],
      ] },
      { type: "p", content: ["El caso del pádel muestra hasta dónde puede llegar un deporte \"nuevo\" en Chile: en pocos años pasó de ser casi desconocido a estar en todos los barrios."] },
      { type: "h2", text: "Cómo elegir con cuál partir" },
      { type: "p", content: ["El mejor deporte para empezar es el que puedes jugar este fin de semana con la gente que ya tienes cerca. Si son pocos y quieren partir hoy, el roundnet es la opción más simple: un set, una pelota y un pedazo de pasto. Si son muchos y les sobra espacio, prueben ultimate."] },
      { type: "h2", text: "Nexus: donde los deportes nuevos se conectan" },
      { type: "p", content: ["En Nexus Sports llevamos más de 10 años trayendo deportes nuevos a Chile y armando comunidad alrededor de ellos. Partimos con el roundnet y queremos que cada vez más gente descubra que hay muchas formas de moverse, jugar y conocer gente."] },
      { type: "p", content: ["En ", { text: "nexussports.cl", href: "/" }, " encuentras equipo para partir y te contamos dónde se juega. Elige uno, junta a tu grupo y pruébalo. Lo más probable es que no sea el último."] },
      { type: "p", content: [{ text: "Where New Sports Connect.", bold: true }] },
    ],
  },
]

/**
 * Slugs de los articulos que reemplazaron los actuales. Redirigen con 301 (en
 * Next, 308 via permanentRedirect) para no dejar 404 en links o indexacion previa.
 */
const LEGACY_BLOG_REDIRECTS: Record<string, string> = {
  "como-elegir-primer-set": "/blog/spikeball-o-roundnet",
  "ejercicios-mejorar-spike": "/blog",
  "guia-armado-rapido": "/blog",
  "resultados-nexus-open": "/blog",
  "comunidad-nexus-numeros": "/blog",
  "review-nexus-tournament": "/blog",
}

export function getLegacyBlogRedirect(slug: string): string | undefined {
  return LEGACY_BLOG_REDIRECTS[slug]
}

/** Categorias que cuentan como guia de juego para el PDP. */
const GUIDE_CATEGORIES = ["Guías", "Tips"]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}

/**
 * Articulo destacado unico, para bloques que muestran uno solo.
 *
 * No hay metrica de lecturas en el proyecto, asi que "destacado" es el flag
 * manual `featured`. Si nadie lo marco, cae al mas reciente por dateISO en vez
 * de devolver undefined: el bloque que lo consume no debe quedar vacio.
 */
export function getFeaturedPost(): BlogPost | undefined {
  return (
    blogPosts.find((p) => p.featured) ??
    [...blogPosts].sort((a, b) => b.dateISO.localeCompare(a.dateISO))[0]
  )
}

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((p) => p.slug)
}

/** Destacados primero, y dentro de cada grupo el mas reciente. */
function byRelevance(a: BlogPost, b: BlogPost): number {
  if (a.featured !== b.featured) return a.featured ? -1 : 1
  return b.dateISO.localeCompare(a.dateISO)
}

/**
 * Articulos relacionados a un producto, en cascada:
 *
 *   1. articulos etiquetados con ese producto (`productHandles`)
 *   2. articulos del deporte correspondiente (`sport` vs productType de Shopify)
 *   3. guias de juego (categorias Guías y Tips), para que el bloque "Cómo se juega"
 *      no caiga en articulos de marca
 *
 * Cada escalon solo completa lo que falta para llegar a `limit`, sin repetir. Si
 * no hay ningun articulo devuelve [], y el bloque que la consume no se renderiza:
 * nunca queda un bloque vacio ni roto.
 */
export function getRelatedPosts({
  productHandle,
  sport,
  limit = 3,
}: {
  productHandle?: string
  sport?: string | null
  limit?: number
}): BlogPost[] {
  const picked: BlogPost[] = []
  const seen = new Set<string>()

  const take = (candidates: BlogPost[]) => {
    for (const post of candidates.sort(byRelevance)) {
      if (picked.length >= limit) return
      if (seen.has(post.slug)) continue
      seen.add(post.slug)
      picked.push(post)
    }
  }

  if (productHandle) {
    take(blogPosts.filter((p) => p.productHandles?.includes(productHandle)))
  }

  if (sport) {
    const normalized = sport.trim().toLowerCase()
    take(blogPosts.filter((p) => p.sport?.trim().toLowerCase() === normalized))
  }

  take(blogPosts.filter((p) => GUIDE_CATEGORIES.includes(p.category)))

  return picked
}
