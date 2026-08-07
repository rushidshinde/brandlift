import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { Users } from '@/collections/Users'
import { Media } from '@/collections/Media'
import { Pages } from '@/collections/Pages'
import { plugins } from '@/Plugins'
import { GlobalSettings } from '@/globalSettings/config'
import { Header } from '@/navigation/header/config'
import { Footer } from '@/navigation/footer/config'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Pages],
  globals: [GlobalSettings, Header, Footer],
  localization: {
    locales: [
      { label: 'English (India)', code: 'en-IN' },
      { label: 'English (US)', code: 'en-US' },
      { label: 'Spanish (Spain)', code: 'es-ES' },
    ],
    defaultLocale: 'en-IN',
    fallback: true,
  },
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
      keepAlive: true,
    },
    push: process.env.NODE_ENV === 'development',
  }),

  sharp,
  plugins: plugins,
})
