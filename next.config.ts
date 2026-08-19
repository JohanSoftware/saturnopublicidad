import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite abrir el sitio en desarrollo desde otros dispositivos de la
  // misma red local (celular, tablet) usando la IP del computador, p.ej.
  // http://192.168.0.3:3000. Agrega aqui la IP local de tu maquina si es
  // distinta.
  allowedDevOrigins: ["192.168.0.3", "localhost", "127.0.0.1"],

  images: {
    // Todas las imagenes del proyecto son locales (public/images/**),
    // por lo que no se necesitan dominios remotos.
    formats: ["image/webp"],
  },
};

export default nextConfig;
