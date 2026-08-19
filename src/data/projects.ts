export type ProjectCategory =
  | "Camisetas"
  | "Gorras"
  | "Esferos"
  | "Avisos"
  | "Publicidad"
  | "Corporativo"
  | "Regalos"
  | "Otros";

export type Project = {
  id: number;
  title: string;
  category: ProjectCategory;
  image: string;
};

export const categories: ProjectCategory[] = [
  "Camisetas",
  "Gorras",
  "Esferos",
  "Avisos",
  "Publicidad",
  "Corporativo",
  "Regalos",
  "Otros",
];

// Portafolio real de Saturno Publicidad. Cada foto fue clasificada en la
// categoría que mejor representa el producto. Para agregar o reemplazar
// trabajos, sube la imagen a public/images/projects/ y agrega o edita su
// entrada aquí.
export const projects: Project[] = [
  // Camisetas
  {
    id: 1,
    title: "Estampado fotográfico personalizado",
    category: "Camisetas",
    image: "/images/projects/camisetas-01.jpg",
  },
  {
    id: 2,
    title: "Logo institucional bordado",
    category: "Camisetas",
    image: "/images/projects/camisetas-02.jpg",
  },

  // Gorras
  {
    id: 3,
    title: "Trucker con estampado a color",
    category: "Gorras",
    image: "/images/projects/gorras-01.jpg",
  },
  {
    id: 4,
    title: "Trucker con logo institucional",
    category: "Gorras",
    image: "/images/projects/gorras-02.jpg",
  },
  {
    id: 5,
    title: "Trucker corporativa",
    category: "Gorras",
    image: "/images/projects/gorras-03.jpg",
  },

  // Esferos
  {
    id: 6,
    title: "Set de lapiceros con llavero",
    category: "Esferos",
    image: "/images/projects/esferos-01.jpg",
  },

  // Avisos
  {
    id: 7,
    title: "Pendón para evento cultural",
    category: "Avisos",
    image: "/images/projects/avisos-01.jpg",
  },
  {
    id: 8,
    title: "Aviso de local comercial",
    category: "Avisos",
    image: "/images/projects/avisos-02.jpg",
  },
  {
    id: 9,
    title: "Valla publicitaria vehicular",
    category: "Avisos",
    image: "/images/projects/avisos-03.jpg",
  },

  // Publicidad
  {
    id: 10,
    title: "Marca en pared corporativa",
    category: "Publicidad",
    image: "/images/projects/publicidad-01.jpg",
  },
  {
    id: 11,
    title: "Valla de concesionario",
    category: "Publicidad",
    image: "/images/projects/publicidad-02.jpg",
  },

  // Corporativo
  {
    id: 12,
    title: "Agenda personalizada con esfero",
    category: "Corporativo",
    image: "/images/projects/corporativo-01.jpg",
  },
  {
    id: 13,
    title: "Libreta ecológica con lápiz",
    category: "Corporativo",
    image: "/images/projects/corporativo-02.jpg",
  },
  {
    id: 14,
    title: "Libreta institucional",
    category: "Corporativo",
    image: "/images/projects/corporativo-03.jpg",
  },
  {
    id: 15,
    title: "Carnet y lanyard institucional",
    category: "Corporativo",
    image: "/images/projects/corporativo-04.jpg",
  },
  {
    id: 16,
    title: "Lanyards personalizados",
    category: "Corporativo",
    image: "/images/projects/corporativo-05.jpg",
  },
  {
    id: 17,
    title: "Lanyards multimarca",
    category: "Corporativo",
    image: "/images/projects/corporativo-06.jpg",
  },

  // Regalos
  {
    id: 18,
    title: "Llavero personalizado",
    category: "Regalos",
    image: "/images/projects/regalos-01.jpg",
  },
  {
    id: 19,
    title: "Vaso térmico personalizado",
    category: "Regalos",
    image: "/images/projects/regalos-02.jpg",
  },
  {
    id: 20,
    title: "Copas grabadas para boda",
    category: "Regalos",
    image: "/images/projects/regalos-03.jpg",
  },
  {
    id: 21,
    title: "Botellas deportivas personalizadas",
    category: "Regalos",
    image: "/images/projects/regalos-04.jpg",
  },
  {
    id: 22,
    title: "Botellas de agua personalizadas",
    category: "Regalos",
    image: "/images/projects/regalos-05.jpg",
  },

  // Otros
  {
    id: 23,
    title: "Bolsa ecológica institucional",
    category: "Otros",
    image: "/images/projects/otros-01.jpg",
  },
  {
    id: 24,
    title: "Bolsa publicitaria de moda",
    category: "Otros",
    image: "/images/projects/otros-02.jpg",
  },
  {
    id: 25,
    title: "Bolsa transparente personalizada",
    category: "Otros",
    image: "/images/projects/otros-03.jpg",
  },
];
