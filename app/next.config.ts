import type { NextConfig } from "next";

const exportarPages = process.env.GITHUB_PAGES_EXPORT === "1";
const rutaBase = exportarPages ? process.env.PAGES_BASE_PATH ?? "" : "";

const config: NextConfig = {
  poweredByHeader: false,
  ...(exportarPages && {
    output: "export",
    basePath: rutaBase,
    trailingSlash: true,
    images: { unoptimized: true },
    env: { NEXT_PUBLIC_RUTA_BASE: rutaBase },
  }),
};

export default config;
