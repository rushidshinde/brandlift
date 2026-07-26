import type { Field, GroupField } from 'payload'

import deepMerge from '@/utilities/deepMerge'

export type LinkAppearances = 'default' | 'outline' | 'secondary' | 'ghost' | 'destructive' | 'link'

export const appearanceOptions: Record<LinkAppearances, { label: string; value: string }> = {
  default: {
    label: 'Default',
    value: 'default',
  },
  secondary: {
    label: 'Secondary',
    value: 'secondary',
  },
  outline: {
    label: 'Outline',
    value: 'outline',
  },
  ghost: {
    label: 'Ghost',
    value: 'ghost',
  },
  destructive: {
    label: 'Destructive',
    value: 'destructive',
  },
  link: {
    label: 'Link',
    value: 'link',
  },
}

export type LinkSizes =
  | 'default'
  | 'xs'
  | 'sm'
  | 'lg'
  | 'icon'
  | 'icon-xs'
  | 'icon-sm'
  | 'icon-lg'

export const sizeOptions: Record<LinkSizes, { label: string; value: string }> = {
  default: { label: 'Default', value: 'default' },
  xs: { label: 'Extra Small', value: 'xs' },
  sm: { label: 'Small', value: 'sm' },
  lg: { label: 'Large', value: 'lg' },
  icon: { label: 'Icon', value: 'icon' },
  'icon-xs': { label: 'Icon XS', value: 'icon-xs' },
  'icon-sm': { label: 'Icon SM', value: 'icon-sm' },
  'icon-lg': { label: 'Icon LG', value: 'icon-lg' },
}

/** Lucide icon names available for selection in the CMS link field. */
export const lucideIconOptions: { label: string; value: string }[] = [
  { label: 'Arrow Right', value: 'ArrowRight' },
  { label: 'Arrow Left', value: 'ArrowLeft' },
  { label: 'Arrow Up', value: 'ArrowUp' },
  { label: 'Arrow Down', value: 'ArrowDown' },
  { label: 'Arrow Down Left', value: 'ArrowDownLeft' },
  { label: 'Arrow Down Right', value: 'ArrowDownRight' },
  { label: 'Arrow Up Left', value: 'ArrowUpLeft' },
  { label: 'Arrow Up Right', value: 'ArrowUpRight' },
  { label: 'External Link', value: 'ExternalLink' },
  { label: 'Download', value: 'Download' },
  { label: 'Upload', value: 'Upload' },
  { label: 'Plus', value: 'Plus' },
  { label: 'Minus', value: 'Minus' },
  { label: 'Check', value: 'Check' },
  { label: 'X', value: 'X' },
  { label: 'Mail', value: 'Mail' },
  { label: 'Phone', value: 'Phone' },
  { label: 'Search', value: 'Search' },
  { label: 'Settings', value: 'Settings' },
  { label: 'Star', value: 'Star' },
  { label: 'Heart', value: 'Heart' },
  { label: 'Share', value: 'Share' },
  { label: 'Trash', value: 'Trash' },
  { label: 'Edit', value: 'Edit' },
  { label: 'Eye', value: 'Eye' },
  { label: 'Link', value: 'Link' },
  { label: 'Globe', value: 'Globe' },
  { label: 'User', value: 'User' },
  { label: 'Users', value: 'Users' },
  { label: 'Calendar', value: 'Calendar' },
  { label: 'Clock', value: 'Clock' },
  { label: 'Map Pin', value: 'MapPin' },
  { label: 'Info', value: 'Info' },
  { label: 'Alert Circle', value: 'AlertCircle' },
  { label: 'Chevron Right', value: 'ChevronRight' },
  { label: 'Chevron Left', value: 'ChevronLeft' },
  { label: 'Chevron Right Circle', value: 'ChevronRightCircle' },
  { label: 'Chevron Left Circle', value: 'ChevronLeftCircle' },
  { label: 'Play', value: 'Play' },
]

type LinkType = (options?: {
  appearances?: LinkAppearances[] | false
  sizes?: LinkSizes[] | false
  icons?: 'lucide' | 'media' | 'both' | false
  disableLabel?: boolean
  dbName?: string
  overrides?: Partial<GroupField>
}) => Field

export const link: LinkType = ({
  appearances,
  sizes,
  icons = 'both',
  disableLabel = false,
  dbName,
  overrides = {},
} = {}) => {
  const linkResult: GroupField = {
    name: 'link',
    type: 'group',
    ...(dbName ? { dbName } : {}),
    admin: {
      hideGutter: true,
    },
    fields: [
      {
        type: 'row',
        fields: [
          {
            name: 'type',
            type: 'radio',
            admin: {
              layout: 'horizontal',
              width: '50%',
            },
            defaultValue: 'reference',
            options: [
              {
                label: 'Internal link',
                value: 'reference',
              },
              {
                label: 'Custom URL',
                value: 'custom',
              },
            ],
          },
          {
            name: 'newTab',
            type: 'checkbox',
            admin: {
              style: {
                alignSelf: 'flex-end',
              },
              width: '50%',
            },
            label: 'Open in new tab',
          },
        ],
      },
    ],
  }

  const linkTypes: Field[] = [
    {
      name: 'reference',
      type: 'relationship',
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'reference',
      },
      label: 'Document to link to',
      relationTo: ['pages'],
      required: true,
    },
    {
      name: 'url',
      type: 'text',
      localized: true,
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'custom',
      },
      label: 'Custom URL',
      required: true,
    },
  ]

  if (!disableLabel) {
    linkTypes.map((linkType) => ({
      ...linkType,
      admin: {
        ...linkType.admin,
        width: '50%',
      },
    }))

    linkResult.fields.push({
      type: 'row',
      fields: [
        ...linkTypes,
        {
          name: 'label',
          type: 'text',
          localized: true,
          admin: {
            width: '50%',
          },
          label: 'Label',
          required: true,
        },
      ],
    })
  } else {
    linkResult.fields = [...linkResult.fields, ...linkTypes]
  }

  if (appearances !== false) {
    let appearanceOptionsToUse = [
      appearanceOptions.default,
      appearanceOptions.secondary,
      appearanceOptions.outline,
      appearanceOptions.destructive,
      appearanceOptions.ghost,
      appearanceOptions.link,
    ]

    if (appearances) {
      appearanceOptionsToUse = appearances.map((appearance) => appearanceOptions[appearance])
    }

    linkResult.fields.push({
      name: 'appearance',
      type: 'select',
      admin: {
        description: 'Choose how the link should be rendered.',
      },
      defaultValue: 'default',
      options: appearanceOptionsToUse,
    })
  }

  if (sizes !== false) {
    let sizeOptionsToUse = Object.values(sizeOptions)

    if (sizes) {
      sizeOptionsToUse = sizes.map((s) => sizeOptions[s])
    }

    linkResult.fields.push({
      name: 'size',
      type: 'select',
      admin: {
        description: 'Choose the size of the link button.',
        condition: (_, siblingData) => siblingData?.appearance !== 'inline',
      },
      defaultValue: 'default',
      options: sizeOptionsToUse,
    })
  }

  if (icons !== false) {
    const iconOptionsToUse: {
      label: string
      value: 'none' | 'lucide' | 'media'
    }[] = [{ label: 'None', value: 'none' }]

    if (icons === 'lucide' || icons === 'both') {
      iconOptionsToUse.push({
        label: 'Lucide Icon',
        value: 'lucide',
      })
    }

    if (icons === 'media' || icons === 'both') {
      iconOptionsToUse.push({
        label: 'Media Upload',
        value: 'media',
      })
    }

    // ── Icon source toggle ──
    linkResult.fields.push({
      name: 'iconType',
      type: 'radio',
      label: 'Icon Source',
      defaultValue: 'none',
      options: iconOptionsToUse,
      admin: {
        layout: 'horizontal',
        description: 'Optionally attach an icon to this link.',
        condition: (_, siblingData) => siblingData?.appearance !== 'inline',
      },
    })

    // Lucide icon
    if (icons === 'lucide' || icons === 'both') {
      linkResult.fields.push({
        name: 'iconName',
        type: 'select',
        label: 'Icon',
        options: lucideIconOptions,
        admin: {
          description: 'Select a built-in icon to display.',
          condition:
            icons === 'both'
              ? (_, siblingData) => siblingData?.iconType === 'lucide'
              : (_, siblingData) =>
                  siblingData?.appearance !== 'inline' &&
                  siblingData?.iconType !== 'none',
        },
      })
    }

    // Media upload
    if (icons === 'media' || icons === 'both') {
      linkResult.fields.push({
        name: 'iconUpload',
        type: 'upload',
        relationTo: 'media',
        label: 'Icon Image',
        admin: {
          allowCreate: false,
          description: 'Upload an SVG or image to use as the icon.',
          condition:
            icons === 'both'
              ? (_, siblingData) => siblingData?.iconType === 'media'
              : (_, siblingData) =>
                  siblingData?.appearance !== 'inline' &&
                  siblingData?.iconType !== 'none',
        },
      })
    }

    linkResult.fields.push({
      name: 'iconPosition',
      type: 'radio',
      label: 'Icon Position',
      defaultValue: 'after',
      options: [
        {
          label: 'Before Text',
          value: 'before',
        },
        {
          label: 'After Text',
          value: 'after',
        },
      ],
      admin: {
        layout: 'horizontal',
        condition: (_, siblingData) => siblingData?.iconType !== 'none',
      },
    })
  }

  return deepMerge(linkResult, overrides)
}
