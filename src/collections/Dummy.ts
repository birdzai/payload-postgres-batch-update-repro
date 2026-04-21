import type { CollectionConfig } from 'payload'

export const Dummy: CollectionConfig = {
  slug: 'dummy',
  fields: [
    {
      name: 'checked',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}
