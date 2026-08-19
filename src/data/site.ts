export const site = {
  name: "Saturno Publicidad",
  shortName: "Saturno",
  slogan: "Tu marca, tu estilo, nuestra impresión.",
  description:
    "En Saturno Publicidad convertimos tus ideas en productos personalizados que representan tu marca, negocio o estilo. Creamos estampados y productos publicitarios para empresas, emprendimientos y clientes particulares en Bogotá.",
  shortDescription:
    "Convertimos tus ideas en productos personalizados que representan tu marca, negocio o estilo.",

  city: "Bogotá",
  country: "Colombia",
  region: "Bogotá D.C.",

  whatsapp: {
    number: "3144017412",
    display: "314 401 7412",
    url: "https://wa.me/573144017412",
  },

  schedule: [
    { label: "Lunes a viernes", value: "8:00 a. m. – 5:00 p. m." },
    { label: "Sábados", value: "9:00 a. m. – 1:00 p. m." },
    { label: "Domingos", value: "Cerrado" },
  ],

  stats: [
    { value: "+500", label: "Proyectos" },
    { value: "+10", label: "Categorías" },
    { value: "100%", label: "Personalizado" },
  ],

  logo: {
    src: "/images/brand/logo.jpg",
    width: 1064,
    height: 650,
  },

  seo: {
    titleDefault: "Saturno Publicidad | Estampados y publicidad en Bogotá",
    titleTemplate: "%s | Saturno Publicidad",
    keywords: [
      "estampados Bogotá",
      "productos personalizados Bogotá",
      "camisetas personalizadas Bogotá",
      "gorras personalizadas Bogotá",
      "publicidad Bogotá",
      "regalos personalizados Bogotá",
      "esferos personalizados",
      "avisos publicitarios Bogotá",
    ],
    ogImage: "/images/projects/camisetas-01.jpg",
  },
} as const;

export const nav = [
  { href: "/", label: "Inicio" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/contacto", label: "Contacto" },
] as const;
