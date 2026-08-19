import type { LucideIcon } from "lucide-react";
import {
  Shirt,
  Crown,
  PenLine,
  Megaphone,
  Volume2,
  Building2,
  Gift,
  Sparkles,
} from "lucide-react";

export type Service = {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  category: string;
};

export const services: Service[] = [
  {
    id: "camisetas",
    name: "Camisetas",
    description:
      "Estampado de camisetas para equipos, empresas y eventos, con acabados duraderos y a full color.",
    icon: Shirt,
    category: "Textil",
  },
  {
    id: "gorras",
    name: "Gorras",
    description:
      "Personalización de gorras bordadas y estampadas para promocionar tu marca dondequiera que vayas.",
    icon: Crown,
    category: "Textil",
  },
  {
    id: "esferos",
    name: "Esferos",
    description:
      "Esferos publicitarios personalizados con tu logo, ideales para regalos corporativos y ferias.",
    icon: PenLine,
    category: "Promocional",
  },
  {
    id: "avisos",
    name: "Avisos",
    description:
      "Avisos publicitarios para locales y negocios, diseñados para dar visibilidad real a tu marca.",
    icon: Volume2,
    category: "Publicidad exterior",
  },
  {
    id: "publicidad",
    name: "Publicidad",
    description:
      "Piezas publicitarias a la medida para campañas, lanzamientos y estrategias de marca.",
    icon: Megaphone,
    category: "Publicidad exterior",
  },
  {
    id: "corporativo",
    name: "Corporativo",
    description:
      "Dotación y material corporativo personalizado que refuerza la identidad de tu empresa.",
    icon: Building2,
    category: "Empresas",
  },
  {
    id: "regalos",
    name: "Regalos",
    description:
      "Regalos personalizados para clientes, empleados o fechas especiales con un toque único.",
    icon: Gift,
    category: "Promocional",
  },
  {
    id: "otros",
    name: "Otros",
    description:
      "Otros productos y acabados especiales, adaptados a la idea y necesidad de tu proyecto.",
    icon: Sparkles,
    category: "A la medida",
  },
];
