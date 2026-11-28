import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { s3Storage } from '@payloadcms/storage-s3'

import dns from 'node:dns'

dns.setServers([
  '8.8.8.8',
  '1.1.1.1',
])

import { collections, Users } from './collections'
import { SiteSettings } from './globals/SiteSettings'
import { SiteSEO } from './globals/SiteSEO'
import { SiteHeader } from './globals/SiteHeader'
import { SiteFooter } from './globals/SiteFooter'
import { getServerEnv } from './lib/env/server'

const env = getServerEnv()
const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL,
  cors: process.env.NEXT_PUBLIC_SERVER_URL ? [process.env.NEXT_PUBLIC_SERVER_URL] : [],
  csrf: process.env.NEXT_PUBLIC_SERVER_URL ? [process.env.NEXT_PUBLIC_SERVER_URL] : [],
  routes: {
    admin: '/admin',
  },
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' - Admin',
      icons: [
        {
          rel: 'icon',
          type: 'image/x-icon',
          url: '/favicon.ico',
        },
      ],
    },
    components: {
      graphics: {
        Logo: '/admin/components/Logo/Logo#Logo',
        Icon: '/admin/components/Icon/Icon#Icon',
      },
      beforeDashboard: [
        '/admin/components/Dashboard/DashboardWelcome#DashboardWelcome',
      ],
      providers: [
        '/admin/components/CropAspect/CropAspectEnhancer#CropAspectEnhancer',
      ],
    },
    livePreview: {
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 375, height: 667 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  collections,
  globals: [SiteSettings, SiteSEO, SiteHeader, SiteFooter],
  editor: lexicalEditor(),
  secret: env.PAYLOAD_SECRET,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: env.DATABASE_URL,
    transactionOptions: false,
    connectOptions: {
      maxPoolSize: 20,
      minPoolSize: 5,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    },
  }),
  sharp,
  // GraphQL is intentionally disabled

  graphQL: {
    disable: true,
  },
  plugins: [
    ...(process.env.S3_BUCKET
      ? [
          s3Storage({
            collections: {
              media: {
                prefix: 'uploads',
                generateFileURL: ({ filename, prefix }) => {
                  return `https://${process.env.S3_BUCKET}.s3.${process.env.S3_REGION}.amazonaws.com/${prefix ? `${prefix}/` : ''}${filename}`
                },
              },
            },
            bucket: process.env.S3_BUCKET!,
            config: {
              credentials: {
                accessKeyId: process.env.S3_ACCESS_KEY_ID!,
                secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
              },
              region: process.env.S3_REGION!,
            },
          }),
        ]
      : []),
  ],
})
