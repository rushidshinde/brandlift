import type { Field } from 'payload'

export const sectionIdField: Field = {
  name: 'sectionId',
  type: 'text',
  label: 'Section ID',
  admin: {
    description:
      'HTML anchor ID for deep linking (e.g. enter "About Us" to link via #about-us). Spaces & special characters are auto-slugified.',
    placeholder: 'e.g. services',
  },
  hooks: {
    beforeValidate: [
      ({ value }) => {
        if (typeof value === 'string' && value.trim()) {
          return value
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/[\s_]+/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '')
        }
        return value
      },
    ],
  },
}
