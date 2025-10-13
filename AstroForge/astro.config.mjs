// @ts-check
import {defineConfig} from 'astro/config'
import tailwind from '@tailwindcss/vite'

import netlify from '@astrojs/netlify'

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwind()]
  },

  image: {
    domains: [
      process.env.IMAGE_DOMAIN_LOCAL || 'localhost',
      process.env.IMAGE_DOMAIN_PRODUCTION || 'example.com'
    ]
  },

  // Configuración de variables de entorno
  env: {
    schema: {
      PUBLIC_API_BASE_URL: {
        context: 'client',
        access: 'public',
        type: 'string'
      },
      PUBLIC_API_TIMEOUT: {
        context: 'client',
        access: 'public',
        type: 'number',
        default: 10000
      },
      PUBLIC_API_RETRY_ATTEMPTS: {
        context: 'client',
        access: 'public',
        type: 'number',
        default: 3
      },
      IMAGE_DOMAIN_LOCAL: {
        context: 'server',
        access: 'secret',
        type: 'string'
      },
      IMAGE_DOMAIN_PRODUCTION: {
        context: 'server',
        access: 'secret',
        type: 'string'
      }
    }
  }

  //adapter: netlify()
})
