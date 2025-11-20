// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  image: {
    domains: ['nps.gov', 'www.nps.gov'], // Add your image domains
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.nps.gov', // Wildcard for subdomains
      },
    ],
  },

});
