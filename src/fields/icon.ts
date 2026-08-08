import type { Field } from 'payload'
import { icons } from 'lucide-react'
import { fontAwesomeIconOptions } from '@/fields/fontawesome'

export type LucideIconName = keyof typeof icons

/**
 * List of all available Lucide icon names, sorted alphabetically (~1,748 icons).
 */
export const lucideIconNames = (Object.keys(icons) as LucideIconName[]).sort()

/**
 * Options array for Payload CMS select field containing all Lucide icons.
 */
export const lucideIconOptions: { label: string; value: string }[] = lucideIconNames.map(
  (name) => ({
    label: name,
    value: name,
  }),
)

export type IconTypeOption = 'none' | 'lucide' | 'fontawesome' | 'media'

export type IconFieldData = {
  iconType?: IconTypeOption | null
  iconName?: string | null
  iconUpload?: any | null
}

export type IconFieldOptions = {
  /** Optional field name prefix (e.g. 'primary' yields 'primaryIconType', 'primaryIconName', 'primaryIconUpload') */
  prefix?: string
  /** Default value for icon source */
  defaultValue?: IconTypeOption
  /** Custom admin field width */
  width?: string
}

/**
 * Helper function returning a flat array of Payload fields for icon selection.
 * Returns `iconType`, `iconName`, and `iconUpload` (or prefixed equivalents) without a GroupField wrapper.
 */
export const icon = (options: IconFieldOptions = {}): Field[] => {
  const { prefix = '', defaultValue = 'none', width = '50%' } = options

  const getFieldName = (name: string) => {
    if (!prefix) return name
    return `${prefix}${name.charAt(0).toUpperCase()}${name.slice(1)}`
  }

  const iconTypeFieldName = getFieldName('iconType')
  const iconNameFieldName = getFieldName('iconName')
  const faIconNameFieldName = getFieldName('faIconName')
  const iconUploadFieldName = getFieldName('iconUpload')

  return [
    {
      type: 'row',
      fields: [
        {
          name: iconTypeFieldName,
          type: 'radio',
          label: 'Icon Source',
          defaultValue,
          options: [
            { label: 'None', value: 'none' },
            { label: 'Lucide Icon', value: 'lucide' },
            { label: 'Font Awesome', value: 'fontawesome' },
            { label: 'Media Upload', value: 'media' },
          ],
          admin: {
            layout: 'horizontal',
            width,
          },
        },
        {
          name: iconNameFieldName,
          type: 'select',
          label: 'Lucide Icon',
          options: lucideIconOptions,
          admin: {
            width,
            description: 'Select an icon from Lucide',
            condition: (_, siblingData) => siblingData?.[iconTypeFieldName] === 'lucide',
          },
        },
        {
          name: faIconNameFieldName,
          type: 'select',
          label: 'Font Awesome Icon',
          options: fontAwesomeIconOptions,
          admin: {
            width,
            description: 'Select an icon from Font Awesome',
            condition: (_, siblingData) => siblingData?.[iconTypeFieldName] === 'fontawesome',
          },
        },
        {
          name: iconUploadFieldName,
          type: 'upload',
          relationTo: 'media',
          label: 'Icon Image',
          admin: {
            width,
            allowCreate: false,
            description: 'Upload an SVG or image to use as the icon',
            condition: (_, siblingData) => siblingData?.[iconTypeFieldName] === 'media',
          },
        },
      ],
    },
  ]
}


