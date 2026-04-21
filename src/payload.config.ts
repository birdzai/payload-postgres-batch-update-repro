import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Dummy } from './collections/Dummy'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Dummy],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [],
  onInit: async (payload) => {
    const existing = await payload.find({
      collection: 'users',
      where: { email: { equals: 'admin@dummy.com' } },
      limit: 1,
    })

    if (existing.totalDocs > 0) return

    await payload.create({
      collection: 'users',
      data: {
        email: 'admin@dummy.com',
        password: 'password',
      },
    })

    for (let i = 0; i < 3; i++) {
      await payload.create({
        collection: 'dummy',
        data: { checked: false },
      })
    }

    payload.logger.info('Seed data created: admin user + 3 Dummy records')
  },
})
