import type { Metadata } from "next";
import type { CityKey } from "@/config/city-service-paths";
import type { InformationKind } from "@/config/information-paths";
import type { ServiceAreaContent } from "@/config/geo-coverage";
import { addArchitectureMoneyCoverage } from "@/config/money-service-coverage";
import { addPaintFinishingCoverage } from "@/config/paint-finishing-coverage";
import { getPaintColourSection, getPaintDetailParagraph } from "@/config/paint-colour-copy";
import { getLightCommercialCopy } from "@/config/light-commercial-repair-copy";
import { collisionAssessmentCopy } from "@/config/collision-assessment-copy";
import { getResprayBumperCopy } from "@/config/respray-bumper-copy";
import { dictionaries, fallbackLocale, type Locale } from "@/config/i18n";
import { getServiceAreaSchema } from "@/config/service-areas";
import { siteConfig } from "@/config/site";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { getAbsoluteUrl } from "@/lib/seo";
import { getFrameStraighteningPath } from "@/config/frame-straightening-paths";
import { findServiceTranslationGroup, serviceTranslationPaths } from "@/config/service-translation-paths";
import { existingCityHubLocales } from "@/config/geography-paths";
import { bodyPanelRelatedLinks } from "@/config/body-panel-related";
import { bodyElementScope } from "@/config/body-element-scope";
import { bodyPanelCopy } from "@/config/body-panel-locales";

export type ArchitectureLink = {
  href: string;
  label: string;
  text?: string;
};

export type ArchitectureFaq = {
  question: string;
  answer: string;
};

export type ArchitectureSection = {
  id?: string;
  links?: ArchitectureLink[];
  heading: string;
  paragraphs: string[];
};

export type ArchitecturePage = {
  informationKind?: InformationKind;
  cityKey?: CityKey;
  serviceAreaName?: string;
  brandDirectory?: boolean;
  serviceTopic?: boolean;
  serviceLabel?: string;
  coverageAreas?: readonly string[];
  serviceArea?: ServiceAreaContent;
  path: string;
  locale?: Locale;
  hubKind?: "services" | "cities";
  alternatePaths?: Partial<Record<Locale, string>>;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  lead: string;
  cta: string;
  sections: ArchitectureSection[];
  links: ArchitectureLink[];
  faq?: ArchitectureFaq[];
  whatsappMessage?: string;
};

const whatsappDefault = createWhatsAppUrl(
  "Hola PINTURA TORREVIEJA. Quiero informacion sobre pintura o reparacion de mi coche. Puedo enviar fotos por WhatsApp.",
);

export const hubPages: ArchitecturePage[] = [
  {
    path: "/servicios",
    title: "Servicios de pintura y carrocería | PaintLab",
    description:
      "Consulta los servicios de pintura por piezas, pintura completa, reparación de carrocería, arañazos y recuperación de faros de PaintLab.",
    h1: "Servicios de pintura y carrocería",
    eyebrow: "Servicios",
    lead:
      "Una guía clara de los trabajos que ofrece el taller para elegir el servicio adecuado antes de enviar las fotos por WhatsApp.",
    cta: "Consultar servicio por WhatsApp",
    sections: [
      {
        heading: "Servicios organizados por necesidad real",
        paragraphs: [
          "Este hub agrupa las paginas principales de pintura y carroceria para que el usuario pueda elegir segun el dano: pintar una pieza, pintar el coche completo, reparar aranazos, pulir la carroceria o recuperar faros.",
          "La estructura evita crear paginas artificiales. Cada servicio existe porque responde a una consulta frecuente y puede recibir enlaces desde ciudades, casos, FAQ y articulos futuros.",
        ],
      },
    ],
    links: [
      { href: "/servicios/chapa-y-pintura", label: "Chapa y pintura en Torrevieja", text: "Servicio completo de carrocería, reparación y pintura." },
      { href: "/servicios/pintura-coche", label: "Pintura de coche", text: "Servicio central para reparar y pintar vehiculos." },
      { href: "/servicios/pintar-coche-completo", label: "Pintar coche completo", text: "Para cambios o restauraciones amplias de pintura." },
      { href: "/servicios/pintar-paragolpes", label: "Pintar paragolpes", text: "Roces, marcas urbanas y danos en plastico." },
      { href: "/servicios/reparacion-carroceria", label: "Reparacion de carroceria", text: "Golpes, paneles y preparacion antes de pintar." },
      { href: "/servicios/reparacion-aranazos-coche", label: "Reparacion de aranazos", text: "Valoracion de marcas leves o profundas." },
      { href: "/servicios/pulido-carroceria", label: "Pulido de carroceria", text: "Brillo, microaranazos y pintura apagada." },
      { href: "/servicios/pulido-faros", label: "Pulido de faros", text: "Opticas opacas o amarillentas." },
      { href: "/pintura-capo", label: "Pintura de capó", text: "Preparación y pintura de una pieza frontal visible." },
      { href: "/pintura-puerta", label: "Pintura de puertas", text: "Daños, roces y acabado integrado en los laterales." },
      { href: "/pintura-aleta", label: "Pintura de aletas", text: "Reparación y pintura alrededor del paso de rueda." },
      { href: "/ciudades", label: "Zonas atendidas", text: "Torrevieja, Orihuela Costa, Guardamar y areas cercanas." },
    ],
  },
  {
    path: "/ciudades",
    title: "Zonas de servicio en Costa Blanca Sur | PaintLab",
    description:
      "Consulta las zonas de servicio de PaintLab en Costa Blanca Sur: Torrevieja, Orihuela Costa, Guardamar del Segura, Ciudad Quesada y La Mata.",
    h1: "Servicio de chapa y pintura en Costa Blanca Sur",
    eyebrow: "Zonas de servicio",
    lead:
      "Información para conductores de localidades cercanas que quieren solicitar una valoración previa antes de llevar el vehículo al taller.",
    cta: "Consultar desde mi zona",
    sections: [
      {
        heading: "Localidades desde las que recibimos consultas",
        paragraphs: [
          "PaintLab tiene su base en Torrevieja y atiende consultas de conductores de Orihuela Costa, Guardamar del Segura, Ciudad Quesada, La Mata y otras localidades de Costa Blanca Sur.",
          "Las páginas locales explican cómo preparar una consulta con fotos y qué daños son habituales en cada zona, sin duplicar la información de la página principal.",
        ],
      },
    ],
    links: [
      { href: "/es", label: "Taller de chapa y pintura en Torrevieja", text: "Página principal de PaintLab y base del taller." },
      { href: "/ciudades/orihuela-costa", label: "Orihuela Costa", text: "Urbanizaciones costeras y desplazamientos habituales." },
      { href: "/ciudades/guardamar-del-segura", label: "Guardamar del Segura", text: "Coches expuestos a sol, arena y salinidad." },
      { href: "/ciudades/ciudad-quesada", label: "Ciudad Quesada", text: "Vehiculos de residentes y uso diario." },
      { href: "/ciudades/la-mata", label: "La Mata", text: "Zona costera cercana a Torrevieja." },
      { href: "/servicios", label: "Servicios disponibles", text: "Consulta los trabajos antes de enviar fotos." },
    ],
  },
  {
    path: "/marcas",
    title: "Pintura de coches por marca | Pintura Torrevieja",
    description:
      "Futura seccion de pintura y reparacion por marcas de coche. En esta fase funciona como hub de arquitectura, sin paginas de marcas todavia.",
    h1: "Pintura por marca de coche",
    eyebrow: "Marcas",
    lead:
      "Esta seccion queda preparada para crecer con marcas reales cuando haya contenido suficiente, casos propios y consultas frecuentes.",
    cta: "Enviar fotos del coche",
    sections: [
      {
        heading: "Preparada para crecer con criterio",
        paragraphs: [
          "No se crean paginas de BMW, Audi, Toyota o Mercedes en esta fase para evitar contenido prematuro. El hub existe para ordenar la arquitectura y recibir enlaces desde futuras fichas y casos reales.",
          "Cuando haya material propio, cada marca debera tener informacion especifica: colores frecuentes, piezas habituales, enlaces a servicios y trabajos realizados.",
        ],
      },
    ],
    links: [
      { href: "/servicios", label: "Servicios", text: "Primero se priorizan servicios reales del taller." },
      { href: "/trabajos-realizados", label: "Trabajos realizados", text: "Los futuros casos ayudaran a validar paginas por marca." },
      { href: "/contacto", label: "Contacto", text: "Consulta por WhatsApp indicando marca y modelo." },
    ],
  },
  {
    path: "/trabajos-realizados",
    title: "Trabajos realizados de pintura de coches | Pintura Torrevieja",
    description:
      "Seccion preparada para publicar trabajos reales de pintura, pulido y reparacion de carroceria cuando haya fotos y datos verificables.",
    h1: "Trabajos realizados",
    eyebrow: "Casos",
    lead:
      "Un espacio para documentar trabajos reales. En esta etapa no se inventan casos, fotos, opiniones ni resultados.",
    cta: "Consultar una reparacion similar",
    sections: [
      {
        heading: "Solo casos verificables",
        paragraphs: [
          "Los casos deben publicarse cuando existan fotos propias, descripcion del problema, proceso realizado y resultado. Eso protege la confianza del usuario y refuerza la calidad del SEO.",
          "Cada caso futuro enlazara con una ciudad, una marca y uno o varios servicios relacionados.",
        ],
      },
    ],
    links: [
      { href: "/servicios", label: "Servicios", text: "Ver los trabajos que ya se pueden consultar." },
      { href: "/marcas", label: "Marcas", text: "Futura conexion entre casos y marcas." },
      { href: "/contacto", label: "Enviar fotos", text: "Solicita una valoracion de tu coche." },
    ],
  },
  {
    path: "/blog",
    title: "Blog sobre pintura de coches y carroceria | Pintura Torrevieja",
    description:
      "Futura guia de consejos sobre pintura de coches, pulido, faros, laca, aranazos y mantenimiento de carroceria.",
    h1: "Blog de pintura y carroceria",
    eyebrow: "Guia",
    lead:
      "El blog queda preparado como hub informativo. En esta fase no se publican articulos para evitar contenido superficial.",
    cta: "Consultar una duda por WhatsApp",
    sections: [
      {
        heading: "Contenido informativo con intencion clara",
        paragraphs: [
          "Los articulos futuros deberan resolver preguntas reales: precios orientativos sin inventar tarifas, diferencias entre pulir y pintar, cuidado de pintura en la costa y preparacion antes de enviar fotos.",
          "Cada articulo debera enlazar a una pagina de servicio cuando exista una necesidad comercial clara.",
        ],
      },
    ],
    links: [
      { href: "/faq", label: "FAQ", text: "Preguntas frecuentes ya disponibles." },
      { href: "/servicios", label: "Servicios", text: "Soluciones comerciales del taller." },
      { href: "/contacto", label: "Contacto", text: "Consulta directa si tienes fotos del dano." },
    ],
  },
  {
    path: "/faq",
    title: "Preguntas frecuentes sobre pintura de coches | Pintura Torrevieja",
    description:
      "FAQ sobre pintura de coches, reparacion de carroceria, pulido, fotos para presupuesto y consultas por WhatsApp.",
    h1: "Preguntas frecuentes",
    eyebrow: "FAQ",
    lead:
      "Respuestas breves a dudas habituales antes de pedir una valoracion de pintura, carroceria o pulido.",
    cta: "Resolver mi duda por WhatsApp",
    sections: [
      {
        heading: "Antes de traer el coche",
        paragraphs: [
          "La mayoria de consultas empiezan con fotos. Una valoracion inicial ayuda a decidir si conviene pintar, reparar, pulir o revisar el coche presencialmente.",
        ],
      },
    ],
    links: [
      { href: "/servicios", label: "Servicios", text: "Elige el tipo de reparacion." },
      { href: "/ciudades", label: "Zonas", text: "Consulta si estas cerca de Torrevieja." },
      { href: "/contacto", label: "Contacto", text: "WhatsApp y telefono." },
    ],
    faq: [
      {
        question: "Puedo pedir una valoracion por WhatsApp?",
        answer:
          "Si. Envia fotos claras del vehiculo, una imagen general, detalles del dano y el modelo del coche para orientar mejor la consulta.",
      },
      {
        question: "Como se decide entre pintar y pulir?",
        answer:
          "Depende de la profundidad del dano. El pulido mejora marcas superficiales y brillo; la pintura se valora cuando hay laca rota, aranazos profundos o piezas danadas.",
      },
      {
        question: "Trabajais solo en Torrevieja?",
        answer:
          "La pagina prioriza Torrevieja y zonas cercanas como Orihuela Costa, Guardamar, Ciudad Quesada y La Mata.",
      },
    ],
  },
  {
    path: "/contacto",
    title: "Contacto para pintura de coches en Torrevieja | Pintura Torrevieja",
    description:
      "Contacta con Pintura Torrevieja por WhatsApp o telefono para consultar pintura de coche, carroceria, pulido o faros.",
    h1: "Contacto",
    eyebrow: "Consulta",
    lead:
      "Envia fotos del vehiculo por WhatsApp para una primera orientacion sobre el trabajo necesario.",
    cta: "Escribir por WhatsApp",
    sections: [
      {
        heading: "Como preparar la consulta",
        paragraphs: [
          "Incluye una foto general del coche, varias fotos de cerca, el modelo, el ano aproximado y la zona que quieres reparar.",
          "Si el dano afecta a varias piezas, conviene mostrar el lateral o frontal completo para valorar si la reparacion debe ser localizada o mas amplia.",
        ],
      },
    ],
    links: [
      { href: "/servicios", label: "Servicios", text: "Revisa las opciones antes de escribir." },
      { href: "/faq", label: "FAQ", text: "Preguntas frecuentes." },
      { href: "/sobre-nosotros", label: "Sobre nosotros", text: "Informacion del taller." },
    ],
  },
  {
    path: "/sobre-nosotros",
    title: "Sobre Pintura Torrevieja | Taller de pintura de coches",
    description:
      "Informacion sobre Pintura Torrevieja, taller enfocado en pintura de vehiculos, carroceria, pulido y atencion por WhatsApp.",
    h1: "Sobre Pintura Torrevieja",
    eyebrow: "Taller",
    lead:
      "Una presentacion sencilla del proyecto: pintura, reparacion estetica y comunicacion clara antes de empezar.",
    cta: "Consultar mi coche",
    sections: [
      {
        heading: "Enfoque de trabajo",
        paragraphs: [
          "El sitio se centra en explicar servicios reales de pintura y carroceria de forma ordenada. La prioridad es que el usuario entienda que puede enviar fotos, recibir orientacion y decidir el siguiente paso.",
          "No se publican garantias, precios, trabajos o opiniones si no estan confirmados. Esa disciplina evita promesas falsas y mantiene la confianza del proyecto.",
        ],
      },
    ],
    links: [
      { href: "/servicios", label: "Servicios", text: "Pintura, carroceria y pulido." },
      { href: "/ciudades", label: "Zonas atendidas", text: "Paginas locales iniciales." },
      { href: "/contacto", label: "Contacto", text: "WhatsApp y telefono." },
    ],
  },
];

export const serviceArchitecturePages: ArchitecturePage[] = [
  {
    path: "/servicios/chapa-y-pintura",
    title: "Chapa y Pintura en Torrevieja | Taller de Carrocería",
    description:
      "Servicio de chapa y pintura en Torrevieja. Reparación de carrocería, pintura de coches, daños, arañazos y acabados profesionales. Solicita una valoración por WhatsApp.",
    h1: "Chapa y pintura en Torrevieja",
    eyebrow: "Servicio de carrocería",
    lead:
      "Servicio completo para reparar daños de chapa, preparar la carrocería y recuperar el acabado del vehículo con pintura profesional.",
    cta: "Solicitar valoración por WhatsApp",
    sections: [
      {
        heading: "Taller de chapa y pintura en Torrevieja",
        paragraphs: [
          "Cada reparación empieza revisando el tipo de daño, la pieza afectada y el estado de la pintura. Así podemos decidir si conviene corregir la chapa, reparar la superficie, pintar una pieza o plantear un trabajo más amplio.",
          "Si un roce va de la puerta a la aleta, ¿hay que pintar las dos piezas? No siempre. En la puerta puede quedar pintura de otro coche, mientras que la aleta puede estar abollada. Revisamos cada pieza para ver qué marcas se pueden limpiar y dónde hace falta reparar la chapa o pintar.",
        ],
      },
      {
        heading: "Reparación de carrocería, golpes y arañazos",
        paragraphs: [
          "La reparación de carrocería puede incluir la corrección de golpes, deformaciones, roces y arañazos que hayan afectado a la chapa o a las capas de pintura.",
          "Preparamos la superficie antes de pintar para que la forma, el color y el acabado queden integrados con las zonas próximas del vehículo.",
        ],
        links: [{
          href: "/trabajos-realizados/reparacion-pintura-aleta-trasera-tesla-model-3",
          label: "Antes y después: reparación y pintura de la aleta trasera de un Tesla Model 3",
        }],
      },
      {
        heading: "Pintura de piezas y pintura completa",
        paragraphs: [
          "Trabajamos la pintura de piezas como paragolpes, puertas, aletas o capó cuando el daño está localizado. También valoramos la pintura completa cuando varias zonas presentan deterioro y una intervención parcial no es suficiente.",
          "La elección depende del alcance real del daño, del color y del estado general de la carrocería; no recomendamos pintar más superficie de la necesaria.",
        ],
      },
      {
        heading: "Pulido y revisión del acabado",
        paragraphs: [
          "Cuando la laca conserva margen de recuperación, el pulido puede mejorar brillo y marcas superficiales sin sustituir una reparación de chapa o una pintura necesaria.",
          "Al finalizar revisamos la uniformidad visual y explicamos los cuidados básicos para conservar el acabado.",
        ],
      },
    ],
    links: [
      { href: "/es", label: "Pintura de coches en Torrevieja", text: "Volver a la página principal de PaintLab." },
      { href: "/servicios/pintura-coche", label: "Pintura de coche", text: "Pintura de una o varias piezas del vehículo." },
      { href: "/servicios/reparacion-carroceria", label: "Reparación de carrocería", text: "Corrección de golpes y superficies antes de pintar." },
      { href: "/servicios/reparacion-aranazos-coche", label: "Reparación de arañazos", text: "Diferencias entre pulido, reparación y pintura." },
      { href: "/servicios/pintar-coche-completo", label: "Pintura completa", text: "Valoración de trabajos amplios de pintura." },
      { href: "/servicios/pintar-paragolpes", label: "Pintura de paragolpes", text: "Roces, marcas y daños en plástico." },
      { href: "/servicios/pulido-carroceria", label: "Pulido de carrocería", text: "Recuperación de brillo y marcas superficiales." },
      { href: "/trabajos-realizados", label: "Trabajos realizados", text: "Casos reales de reparación y pintura." },
    ],
    faq: [
      {
        question: "¿Qué incluye un servicio de chapa y pintura?",
        answer:
          "Incluye la valoración del daño, la reparación necesaria de la carrocería, la preparación de la superficie y la pintura de la zona o pieza acordada.",
      },
      {
        question: "¿Se puede reparar y pintar solo una pieza?",
        answer:
          "Sí. Se valora el daño, el color y la transición con las piezas cercanas antes de decidir el alcance del trabajo.",
      },
      {
        question: "¿El pulido sirve para cualquier arañazo?",
        answer:
          "No. Puede mejorar marcas superficiales, pero los arañazos que atraviesan la laca o afectan a la pintura requieren otra reparación.",
      },
      {
        question: "¿Puedo solicitar una valoración por WhatsApp?",
        answer:
          "Sí. Envía una foto general y varias imágenes cercanas con buena luz para realizar una primera orientación antes de revisar el vehículo en el taller.",
      },
    ],
  },
  {
    path: "/servicios/pintura-coche",
    title: "Pintura de coche en Torrevieja | PaintLab",
    description:
      "Pintura de coche en Torrevieja para una o varias piezas, igualación de color y repintado de automóvil. Consulta el trabajo por WhatsApp.",
    h1: "Pintura de coche en Torrevieja",
    eyebrow: "Servicio",
    lead:
      "En PaintLab, en Torrevieja, podemos pintar una sola pieza si el daño está localizado. Revisamos el barniz y el color de los paneles contiguos para valorar si hace falta difuminar.",
    cta: "Consultar pintura de coche",
    sections: [
      {
        heading: "¿Cuándo conviene pintar el coche?",
        paragraphs: [
          "Si la marca solo afecta a la superficie del barniz, puede bastar con pulir. Si la laca se desprende o falta pintura, hay que valorar el repintado.",
          "Para una primera valoración, envíanos una foto de cerca y otra que muestre la pieza completa con los paneles vecinos.",
        ],
      },
      {
        heading: "Preparación y color",
        paragraphs: [
          "El lijado y la limpieza preparan la superficie para que el nuevo acabado se adhiera correctamente. Antes de pintar se protegen las piezas contiguas para evitar que reciban pintura. Cuando hace falta imprimación, se elige según el material de la pieza y el estado del fondo. En un acabado bicapa, la base aporta el color y el barniz lo protege y define el brillo. Al terminar, conviene revisar la uniformidad del acabado, los bordes y cómo se ve la pieza junto a las contiguas.",
        ],
      },
    ],
    links: [
      { href: "/servicios/chapa-y-pintura", label: "Chapa y pintura en Torrevieja" },
      { href: "/servicios/pintar-coche-completo", label: "Pintar coche completo" },
      { href: "/servicios/pintar-paragolpes", label: "Pintar paragolpes" },
      { href: "/servicios/reparacion-carroceria", label: "Reparacion de carroceria" },
      { href: "/pintura-capo", label: "Pintar el capó" },
      { href: "/pintura-puerta", label: "Servicio de pintura de puerta" },
      { href: "/pintura-aleta", label: "Reparación y pintura de aleta" },
      {
        href: "/trabajos-realizados/reparacion-aleta-delantera-nissan-qashqai",
        label: "Reparación y pintura de Nissan Qashqai",
        text: "Ver un trabajo real de reparación y pintura de una aleta delantera.",
      },
      { href: "/es", label: "PaintLab Torrevieja" },
      { href: "/servicios", label: "Todos los servicios" },
    ],
    faq: [
      {
        question: "Se puede pintar solo una pieza?",
        answer:
          "Si. Depende del dano, del color y de como se integra la pieza con el resto de la carroceria.",
      },
      {
        question: "Que fotos conviene enviar?",
        answer:
          "Una foto general del coche, varias fotos de cerca y una imagen con luz natural desde otro angulo.",
      },
    ],
  },
  {
    path: "/servicios/pintar-coche-completo",
    title: "Pintar coche completo en Torrevieja | Pintura completa",
    description:
      "Pintar coche completo en Torrevieja para restaurar imagen exterior, renovar pintura deteriorada o corregir varios paneles.",
    h1: "Pintar coche completo",
    eyebrow: "Servicio",
    lead:
      "¿La pintura está deteriorada en varias zonas? Envíanos fotos del coche por WhatsApp para valorar si conviene pintarlo entero o reparar solo algunas piezas.",
    cta: "Consultar pintura completa",
    sections: [
      {
        heading: "Pintura completa con valoracion previa",
        paragraphs: [
          "No todas las zonas del coche necesitan la misma preparación. En el techo o el capó, un barniz levantado puede obligar a retirar parte del acabado; en los laterales, una reparación antigua mal adherida debe corregirse antes de repintar. En los paragolpes de plástico, la preparación se adapta al material. Si el acabado existente está bien adherido, no hay por qué retirarlo por completo.",
          "La pintura completa puede tener sentido cuando varias piezas estan deterioradas, cuando el coche ha perdido presencia o cuando se busca una restauracion estetica mas uniforme.",
        ],
      },
      {
        heading: "Evitar expectativas irreales",
        paragraphs: [
          "No todos los coches necesitan pintura completa. A veces una combinacion de reparacion localizada y pulido puede ser mas proporcionada. La consulta inicial sirve para ordenar esa decision.",
        ],
      },
    ],
    links: [
      { href: "/servicios/chapa-y-pintura", label: "Chapa y pintura en Torrevieja" },
      { href: "/servicios/pintura-coche", label: "Pintura de coche" },
      { href: "/servicios/pulido-carroceria", label: "Pulido de carroceria" },
      { href: "/servicios/reparacion-carroceria", label: "Reparacion de carroceria" },
      { href: "/pintura-capo", label: "Pintura completa del capó" },
      { href: "/pintura-puerta", label: "Pintura de una puerta" },
      { href: "/pintura-aleta", label: "Pintura de una aleta" },
      { href: "/contacto", label: "Contacto" },
    ],
  },
  {
    path: "/servicios/pintar-paragolpes",
    title: "Pintar paragolpes en Torrevieja | Reparacion estetica",
    description:
      "Pintar paragolpes en Torrevieja para roces de aparcamiento, marcas en plastico, aranazos e igualacion de color.",
    h1: "Pintar paragolpes",
    eyebrow: "Servicio",
    lead:
      "¿Se puede pintar un paragolpes rozado? Si el plástico conserva su forma y no tiene grietas, puede bastar con preparar y pintar la zona dañada.",
    cta: "Consultar paragolpes",
    sections: [
      {
        heading: "¿Qué se revisa antes de pintar?",
        paragraphs: [
          "En las esquinas comprobamos si, además de la pintura saltada, hay deformaciones, grietas o daños en los soportes.",
          "Una foto de frente y otra de perfil ayudan a ver si el paragolpes sigue alineado con la aleta.",
        ],
      },
      {
        heading: "Integracion con el frontal o la parte trasera",
        paragraphs: [
          "El color del paragolpes debe leerse junto a aletas, capo o porton. Por eso se revisa el conjunto y no solo el punto marcado.",
        ],
      },
    ],
    links: [
      { href: "/servicios/reparacion-carroceria", label: "Reparacion de carroceria" },
      { href: "/servicios/reparacion-aranazos-coche", label: "Reparacion de aranazos" },
      { href: "/ciudades/orihuela-costa", label: "Orihuela Costa" },
      { href: "/servicios", label: "Todos los servicios" },
    ],
    faq: [
      {
        question: "Se pinta todo el paragolpes o solo una zona?",
        answer:
          "Depende del color, la posicion del dano y el estado del plastico. Se valora con fotos antes de recomendar.",
      },
    ],
  },
  {
    path: "/servicios/reparacion-carroceria",
    title: "Reparacion de carroceria en Torrevieja | Chapa y pintura",
    description:
      "Reparacion de carroceria en Torrevieja para golpes, paneles danados, roces y preparacion antes de pintura.",
    h1: "Reparacion de carroceria",
    eyebrow: "Servicio",
    lead:
      "En PaintLab, en Torrevieja, revisamos la forma de la chapa y el estado de la pintura para valorar si se puede reparar la pieza original.",
    cta: "Consultar carrocería",
    sections: [
      {
        heading: "¿Se puede conservar una puerta abollada?",
        paragraphs: [
          "Depende de la profundidad del golpe y de si afecta al borde o al cierre. Primero comprobamos cómo encaja la puerta y si se puede recuperar su forma.",
          "En el Volkswagen Touran recuperamos la forma de la puerta trasera derecha y la pintamos sin sustituirla ni pintar las piezas contiguas.",
        ],
      },
      {
        heading: "Valoracion segun el dano",
        paragraphs: [
          "Restaurar el perfil de una aleta o una puerta corrige la forma de esa pieza. Si el golpe ha desplazado sus puntos de fijación o la estructura que la rodea, recuperar ese perfil no basta para dar por resuelto el daño.",
        ],
      },
    ],
    links: [
      { href: "/servicios/chapa-y-pintura", label: "Chapa y pintura en Torrevieja" },
      { href: "/servicios/pintura-coche", label: "Pintura de coche" },
      { href: "/servicios/pintar-paragolpes", label: "Pintar paragolpes" },
      { href: "/servicios/reparacion-aranazos-coche", label: "Reparacion de aranazos" },
      { href: "/pintura-capo", label: "Reparación y pintura de capó" },
      { href: "/pintura-puerta", label: "Daños en puertas" },
      { href: "/pintura-aleta", label: "Reparación de aletas" },
      {
        href: "/trabajos-realizados/reparacion-aleta-delantera-nissan-qashqai",
        label: "Ver trabajo realizado: Nissan Qashqai",
        text: "Ejemplo real de reparación de daños y pintura de una aleta delantera.",
      },
      { href: "/es", label: "Chapista en Torrevieja" },
    ],
    faq: [
      {
        question: "La reparacion de carroceria incluye pintura?",
        answer:
          "Cuando el dano afecta a la pintura, normalmente hay que preparar y pintar la zona o la pieza. Se confirma tras revisar el coche.",
      },
    ],
  },
  {
    path: "/servicios/reparacion-aranazos-coche",
    title: "Reparacion de aranazos de coche en Torrevieja",
    description:
      "Reparacion de aranazos de coche en Torrevieja. Valoracion de marcas superficiales, profundas, roces y pintura saltada.",
    h1: "Reparacion de aranazos de coche",
    eyebrow: "Servicio",
    lead:
      "Algunas marcas superficiales pueden mejorar con un pulido. Si el arañazo ha atravesado el barniz, puede ser necesario repintar la zona.",
    cta: "Consultar por WhatsApp",
    sections: [
      {
        heading: "¿Cuándo basta con pulir un arañazo?",
        paragraphs: [
          "Una marca superficial en el barniz puede mejorar con el pulido. Si falta pintura, puede hacer falta repintar la zona. Si la chapa se ha hundido, también hay que valorar cómo recuperar su forma.",
          "Para una primera valoración, envíanos por WhatsApp una foto de la pieza entera y otra del roce de cerca, con luz natural. Si hay una abolladura, añade una toma de perfil.",
        ],
      },
      {
        heading: "Roces de aparcamiento y marcas largas",
        paragraphs: [
          "Un roce puede dejar pintura de otro coche sobre la tuya. Si la marca va de la puerta a la aleta, revisamos cada pieza por separado para ver qué se puede limpiar o pulir y dónde se ha perdido pintura.",
        ],
      },
    ],
    links: [
      { href: "/servicios/chapa-y-pintura", label: "Chapa y pintura en Torrevieja" },
      { href: "/servicios/pulido-carroceria", label: "Pulido de carrocería" },
      { href: "/servicios/pintura-coche", label: "Pintura de coche" },
      { href: "/servicios/pintar-paragolpes", label: "Pintar paragolpes" },
      { href: "/pintura-puerta", label: "Arañazos y pintura de puerta" },
      { href: "/pintura-aleta", label: "Roces y pintura de aleta" },
      { href: "/pintura-capo", label: "Marcas y pintura de capó" },
      { href: "/faq", label: "FAQ" },
    ],
    faq: [
      {
        question: "El pulido elimina todos los aranazos?",
        answer:
          "No. El pulido ayuda con marcas superficiales, pero los aranazos profundos pueden necesitar pintura.",
      },
    ],
  },
  {
    path: "/servicios/pulido-carroceria",
    title: "Pulido de carroceria en Torrevieja | Brillo y microaranazos",
    description:
      "Pulido de carroceria en Torrevieja para recuperar brillo, mejorar microaranazos y valorar pintura apagada.",
    h1: "Pulido de carroceria",
    eyebrow: "Servicio",
    lead:
      "Una alternativa a pintar cuando la laca esta recuperable y el problema principal es brillo, marcas finas o aspecto apagado.",
    cta: "Consultar pulido",
    sections: [
      {
        heading: "Cuando pulir antes de pintar",
        paragraphs: [
          "El pulido puede mejorar microaranazos, marcas superficiales y perdida de brillo. No corrige golpes, pintura saltada ni laca destruida.",
          "En la costa, el sol, el polvo y lavados rapidos pueden apagar la pintura con el tiempo. Una revision previa evita insistir en zonas delicadas.",
        ],
      },
      {
        heading: "Acabado mas uniforme",
        paragraphs: [
          "El pulido tambien puede ayudar despues de una reparacion para equilibrar el aspecto general del coche si algunas piezas se ven mas nuevas que otras.",
        ],
      },
    ],
    links: [
      { href: "/servicios/reparacion-aranazos-coche", label: "Reparacion de aranazos" },
      { href: "/servicios/pulido-faros", label: "Pulido de faros" },
      { href: "/servicios/pintura-coche", label: "Pintura de coche" },
      { href: "/ciudades/guardamar-del-segura", label: "Guardamar del Segura" },
    ],
    faq: [
      {
        question: "Cuando no conviene pulir?",
        answer:
          "Cuando la laca esta rota, hay pintura saltada o el dano es profundo. En esos casos se valora reparacion o pintura.",
      },
    ],
  },
  {
    path: "/servicios/pulido-faros",
    title: "Pulido de faros en Torrevieja | Opticas opacas",
    description:
      "Pulido de faros en Torrevieja para opticas opacas, amarillentas o apagadas por sol y uso diario.",
    h1: "Pulido de faros",
    eyebrow: "Servicio",
    lead:
      "Recuperacion visual de opticas cuando el desgaste esta en la superficie exterior del faro.",
    cta: "Consultar faros",
    sections: [
      {
        heading: "Faros opacos por sol y envejecimiento",
        paragraphs: [
          "Los faros pueden verse amarillentos o mates por exposicion solar. El pulido mejora la presencia del frontal cuando el dano es superficial.",
          "Si hay humedad interior, grietas o material muy deteriorado, la mejora puede ser limitada. Por eso conviene revisar fotos antes.",
        ],
      },
      {
        heading: "Frontal mas cuidado",
        paragraphs: [
          "Unos faros claros combinan bien con pintura de paragolpes, pintura de capo o pulido de carroceria cuando se busca mejorar el aspecto frontal del coche.",
        ],
      },
    ],
    links: [
      { href: "/servicios/pulido-carroceria", label: "Pulido de carroceria" },
      { href: "/servicios/pintar-paragolpes", label: "Pintar paragolpes" },
      { href: "/ciudades/la-mata", label: "La Mata" },
      { href: "/servicios", label: "Todos los servicios" },
    ],
    faq: [
      {
        question: "El pulido arregla faros con humedad?",
        answer:
          "No. Si el problema esta dentro del faro, el pulido exterior solo puede mejorar parcialmente la apariencia.",
      },
    ],
  },
];

export const cityArchitecturePages: ArchitecturePage[] = [
  {
    path: "/ciudades/orihuela-costa",
    title: "Pintura de coches en Orihuela Costa | Carroceria y pulido",
    description:
      "Pintura de coches para Orihuela Costa, La Zenia, Cabo Roig y Playa Flamenca con consulta por WhatsApp.",
    h1: "Pintura de coches en Orihuela Costa",
    eyebrow: "Ciudad",
    lead:
      "Orientada a residentes y vehiculos que se mueven entre urbanizaciones costeras, parkings y zonas comerciales.",
    cta: "Consultar desde Orihuela Costa",
    sections: [
      {
        heading: "Urbanizaciones, parkings y roces laterales",
        paragraphs: [
          "En Orihuela Costa las consultas suelen venir de roces en paragolpes, laterales marcados en aparcamientos, pequenas reparaciones y pintura deteriorada por exposicion al sol.",
          "Para valorar el trabajo es util enviar fotos desde varios angulos, especialmente si el dano cruza de paragolpes a aleta o puerta.",
        ],
      },
    ],
    links: [
      { href: "/servicios/pintar-paragolpes", label: "Pintar paragolpes" },
      { href: "/servicios/reparacion-carroceria", label: "Reparacion de carroceria" },
      { href: "/servicios/reparacion-aranazos-coche", label: "Reparacion de aranazos" },
      { href: "/es", label: "Taller principal en Torrevieja" },
    ],
  },
  {
    path: "/ciudades/guardamar-del-segura",
    title: "Pintura de coches en Guardamar del Segura | Pintura y pulido",
    description:
      "Pintura de coches cerca de Guardamar del Segura para carroceria, pulido, faros y roces de aparcamiento.",
    h1: "Pintura de coches en Guardamar del Segura",
    eyebrow: "Ciudad",
    lead:
      "Pagina local para vehiculos expuestos a sol, arena, salinidad y uso costero frecuente.",
    cta: "Consultar desde Guardamar",
    sections: [
      {
        heading: "Sol, arena y pintura apagada",
        paragraphs: [
          "En zonas de costa como Guardamar, la pintura puede perder brillo antes, especialmente en capo, techo y piezas horizontales. No siempre hace falta pintar: a veces se valora pulido.",
          "Si hay aranazos profundos o laca abierta, conviene revisar si la solucion requiere pintura localizada o reparacion previa.",
        ],
      },
    ],
    links: [
      { href: "/servicios/pulido-carroceria", label: "Pulido de carroceria" },
      { href: "/servicios/pulido-faros", label: "Pulido de faros" },
      { href: "/servicios/pintura-coche", label: "Pintura de coche" },
      { href: "/ciudades/ciudad-quesada", label: "Ciudad Quesada" },
    ],
  },
  {
    path: "/ciudades/ciudad-quesada",
    title: "Pintura de coches en Ciudad Quesada | Pintura Torrevieja",
    description:
      "Pintura y reparacion estetica de coches para Ciudad Quesada y Rojales, con valoracion previa por WhatsApp.",
    h1: "Pintura de coches en Ciudad Quesada",
    eyebrow: "Ciudad",
    lead:
      "Pagina para consultas desde Ciudad Quesada, con foco en coches de residentes, uso diario y preparacion para venta.",
    cta: "Consultar desde Ciudad Quesada",
    sections: [
      {
        heading: "Coches de residentes y mantenimiento estetico",
        paragraphs: [
          "En Ciudad Quesada son habituales consultas de coches de uso diario que necesitan mejorar presencia: paragolpes marcados, puertas con roces, faros opacos o pintura apagada.",
          "Una descripcion clara del uso del vehiculo ayuda a decidir entre reparacion puntual, pintura de pieza o pulido.",
        ],
      },
    ],
    links: [
      { href: "/servicios/reparacion-aranazos-coche", label: "Reparacion de aranazos" },
      { href: "/servicios/pintar-paragolpes", label: "Pintar paragolpes" },
      { href: "/servicios/pulido-faros", label: "Pulido de faros" },
      { href: "/ciudades/guardamar-del-segura", label: "Guardamar" },
    ],
  },
  {
    path: "/ciudades/la-mata",
    title: "Pintura de coches en La Mata | Reparacion y pulido",
    description:
      "Pintura de coches en La Mata para roces, paragolpes, pulido, faros y reparacion de carroceria cerca de Torrevieja.",
    h1: "Pintura de coches en La Mata",
    eyebrow: "Ciudad",
    lead:
      "Pagina local para La Mata, enfocada en reparaciones cercanas a Torrevieja sin repetir contenido generico.",
    cta: "Consultar desde La Mata",
    sections: [
      {
        heading: "Zona costera cercana a Torrevieja",
        paragraphs: [
          "En La Mata se combinan uso urbano, aparcamientos cerca de playa y exposicion al sol. Eso puede traducirse en paragolpes marcados, faros opacos o pintura sin brillo.",
          "Si el dano es pequeno, las fotos ayudan a decidir si basta con pulido o si hay que pintar una pieza concreta.",
        ],
      },
    ],
    links: [
      { href: "/servicios/pulido-faros", label: "Pulido de faros" },
      { href: "/servicios/pintar-paragolpes", label: "Pintar paragolpes" },
      { href: "/servicios/pintura-coche", label: "Pintura de coche" },
      { href: "/es", label: "Chapa y pintura en Torrevieja" },
    ],
  },
];

export const architecturePages = [
  ...hubPages,
  ...serviceArchitecturePages,
  ...cityArchitecturePages,
];

export const footerHubLinks = [
  { href: "/servicios", label: "Servicios", translationIndex: 0 },
  { href: "/ciudades", label: "Ciudades", translationIndex: 1 },
  { href: "/trabajos-realizados", label: "Trabajos", translationIndex: 3 },
  { href: "/faq", label: "FAQ", translationIndex: 5 },
  { href: "/contacto", label: "Contacto", translationIndex: 6 },
  { href: "/sobre-nosotros", label: "Sobre nosotros", translationIndex: 7 },
];

export const oldToNewServiceUrlMap = [
  { old: "/pintura-coche-torrevieja", next: "/servicios/pintura-coche" },
  { old: "/pintura-parachoques", next: "/servicios/pintar-paragolpes" },
  { old: "/reparacion-carroceria", next: "/servicios/reparacion-carroceria" },
  { old: "/pulido-carroceria", next: "/servicios/pulido-carroceria" },
  { old: "/pulido-faros", next: "/servicios/pulido-faros" },
] as const;

export function getArchitecturePage(path: string) {
  const page = architecturePages.find((page) => page.path === path);
  if (!page) return undefined;
  const covered = addPaintFinishingCoverage(addArchitectureMoneyCoverage(page));
  const key = findServiceTranslationGroup(path);
  const additions = key ? bodyPanelRelatedLinks("es", key).filter(link => !covered.links.some(old => old.href === link.href)) : [];
  const extra = key === "body" || key === "paint" ? [{ heading: bodyPanelCopy.es.inspection, paragraphs: [bodyElementScope.es[key]] }] : [];
  const detail = getPaintDetailParagraph("es", key);
  const commercial = getLightCommercialCopy("es", key);
  const additionsToCopy = [detail, commercial, getResprayBumperCopy("es", key), key === "body" ? collisionAssessmentCopy.es[0] : undefined].filter((paragraph): paragraph is string => Boolean(paragraph));
  const sections = additionsToCopy.length ? covered.sections.map((section, index) => index === 0
    ? { ...section, paragraphs: [...section.paragraphs, ...additionsToCopy] } : section) : covered.sections;
  const paintLinks = key === "polish" && !covered.links.some(link => link.href === serviceTranslationPaths.fullPaint.es)
    ? [{ href: serviceTranslationPaths.fullPaint.es, label: "Pintura completa del coche" }] : [];
  const enhanced = { ...covered, sections: [...sections, ...extra, ...(key === "paint" ? [getPaintColourSection("es")] : [])], links: [...covered.links, ...additions, ...paintLinks] };
  return ["/servicios", "/servicios/reparacion-carroceria", "/servicios/pintura-coche", "/servicios/pintar-coche-completo", "/servicios/chapa-y-pintura"].includes(path)
    ? { ...enhanced, links: [...enhanced.links, { href: getFrameStraighteningPath("es"), label: "Bancada y enderezado de carrocería" }] }
    : enhanced;
}

export function getArchitectureMetadata(page: ArchitecturePage): Metadata {
  const url = getAbsoluteUrl(page.path);
  const locale = page.locale ?? "es";
  const group = findServiceTranslationGroup(page.path);
  const paths = page.alternatePaths ?? (group ? serviceTranslationPaths[group] : undefined);
  const alternateEntries = Object.entries(paths ?? {});
  const alternateLanguages = alternateEntries.length
    ? {
        ...Object.fromEntries(
          alternateEntries.map(([language, path]) => [language, getAbsoluteUrl(path)]),
        ),
        "x-default": getAbsoluteUrl(paths?.[fallbackLocale] ?? page.path),
      }
    : undefined;

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: url,
      languages: alternateLanguages,
    },
    openGraph: {
      type: "website",
      locale: dictionaries[locale].locale,
      alternateLocale: Object.entries(page.alternatePaths ?? {})
        .filter(([language]) => page.hubKind !== "cities" || page.coverageAreas || existingCityHubLocales.includes(language as Locale))
        .map(([language]) => language as Locale)
        .filter((language) => language !== locale)
        .map((language) => dictionaries[language].locale),
      url,
      siteName: siteConfig.name,
      title: page.title,
      description: page.description,
      images: [
        {
          url: getAbsoluteUrl("/images/og-image.webp"),
          width: 1200,
          height: 630,
          alt: page.h1,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [getAbsoluteUrl("/images/og-image.webp")],
    },
  };
}

export function getArchitectureStructuredData(page: ArchitecturePage) {
  const url = getAbsoluteUrl(page.path);
  const locale = page.locale ?? "es";
  const businessId = `${siteConfig.url}/#autobodyshop`;
  const websiteId = `${siteConfig.url}/#website`;
  const pageId = `${url}#webpage`;
  const isServicePage = page.serviceTopic || page.path.startsWith("/servicios/") || page.alternatePaths?.es === "/servicios/bancada-carroceria";
  const serviceId = `${url}#service`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": page.informationKind === "contact" ? "ContactPage" : page.informationKind === "about" ? "AboutPage" : page.coverageAreas || page.brandDirectory ? "CollectionPage" : "WebPage",
      spatialCoverage: page.coverageAreas?.map((name) => ({ "@type": "Place", name })),
      "@id": pageId,
      url,
      name: page.title,
      description: page.description,
      inLanguage: locale,
      isPartOf: {
        "@id": websiteId,
      },
      about: {
        "@id": businessId,
      },
      mainEntity: isServicePage ? { "@id": serviceId } : undefined,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: siteConfig.businessName,
          item: siteConfig.url,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: page.h1,
          item: url,
        },
      ],
    },
  ];

  if (isServicePage) {
    graph.push({
      "@type": "Service",
      "@id": serviceId,
      url,
      name: page.h1,
      description: page.description,
      serviceType: page.h1,
      provider: {
        "@id": businessId,
      },
      areaServed: page.serviceAreaName ? [{ "@type": "Place", name: page.serviceAreaName }] : getServiceAreaSchema(),
    });
  }

  if (page.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: page.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function getArchitectureWhatsappUrl(page: ArchitecturePage) {
  return createWhatsAppUrl(
    page.whatsappMessage ??
      `Hola PINTURA TORREVIEJA. Quiero informacion sobre: ${page.h1}. Puedo enviar fotos por WhatsApp.`,
  );
}

export { whatsappDefault };
