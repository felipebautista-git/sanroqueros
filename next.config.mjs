import { withPayload } from "@payloadcms/next/withPayload";
// Permitir Server Actions detrás de proxy (Codespaces) evitando error de X-Forwarded-Host vs Origin
const allowedOrigins = ["localhost:3000", "127.0.0.1:3000", "0.0.0.0:3000"];
// Si NEXT_PUBLIC_SITE_URL está definido (e.g. https://mi-dominio:3000), agregamos su host
if (process.env.NEXT_PUBLIC_SITE_URL) {
  try {
    const u = new URL(process.env.NEXT_PUBLIC_SITE_URL);
    if (u.host) allowedOrigins.push(u.host);
  } catch { }
}
if (process.env.NEXT_ALLOWED_ORIGINS) {
  allowedOrigins.push(
    ...process.env.NEXT_ALLOWED_ORIGINS.split(',').map(s => s.trim()).filter(Boolean)
  )
}
if (process.env.CODESPACE_NAME && process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN) {
  allowedOrigins.push(
    `${process.env.CODESPACE_NAME}-3000.${process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}`,
  );
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Posts antiguos del blog (reemplazados el 2026-12-04) que Search Console aún muestra:
  // redirección permanente al contenido actual más cercano
  async redirects() {
    return [
      { source: '/blog/beneficios-grooming-profesional', destination: '/perros', permanent: true },
      { source: '/blog/cuidado-basico-perros-gatos', destination: '/blog/cada-cuanto-banar-a-tu-perro', permanent: true },
      // La política de datos vive en /privacidad (dirección que usan los términos)
      { source: '/politica-de-privacidad', destination: '/privacidad', permanent: true },
    ]
  },
  experimental: {
    serverActions: {
      allowedOrigins,
    },
  },
  serverExternalPackages: [
    '@aws-sdk/client-s3',
    '@aws-sdk/s3-request-presigner',
  ],
  webpack: (config) => {
    config.externals = [...(config.externals || []), {
      '@aws-sdk/client-s3': '@aws-sdk/client-s3',
      '@aws-sdk/s3-request-presigner': '@aws-sdk/s3-request-presigner',
    }]
    return config
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default withPayload(nextConfig)
