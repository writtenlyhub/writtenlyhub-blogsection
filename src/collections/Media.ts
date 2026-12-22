import type { CollectionConfig } from 'payload'
import { revalidateCollection } from '../lib/utils/revalidate'

export const Media: CollectionConfig = {
  slug: 'media',
  upload: {
    staticDir: 'public/media',
    imageSizes: [
      {
        name: 'thumbnail',
        width: 400,
        withoutEnlargement: true,
      },
      {
        name: 'card',
        width: 768,
        withoutEnlargement: true,
      },
      {
        name: 'feature',
        width: 1024,
        withoutEnlargement: true,
      },
      {
        name: 'og',
        width: 1200,
        height: 675,
        withoutEnlargement: true,
      },
    ],
    adminThumbnail: 'thumbnail',
    mimeTypes: ['image/*'],
  },
  access: {
    read: () => true,
    create: async ({ req }) => {
      const isBootstrap = (await req.payload.count({ collection: 'users' })).totalDocs === 0
      return req.user ? true : isBootstrap
    },
    update: async ({ req }) => {
      const isBootstrap = (await req.payload.count({ collection: 'users' })).totalDocs === 0
      return req.user ? true : isBootstrap
    },
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: {
    afterChange: [() => revalidateCollection(['blogs', 'success-stories'])],
    afterDelete: [() => revalidateCollection(['blogs', 'success-stories'])],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      name: 'caption',
      type: 'text',
    },
  ],
}
