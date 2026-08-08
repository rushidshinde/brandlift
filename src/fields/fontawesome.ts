import * as solidIcons from '@fortawesome/free-solid-svg-icons'
import * as brandIcons from '@fortawesome/free-brands-svg-icons'
import * as regularIcons from '@fortawesome/free-regular-svg-icons'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'

function extractIcons(pack: Record<string, any>): Record<string, IconDefinition> {
  const result: Record<string, IconDefinition> = {}
  for (const [key, value] of Object.entries(pack)) {
    if (
      key.startsWith('fa') &&
      value &&
      typeof value === 'object' &&
      'iconName' in value &&
      'prefix' in value
    ) {
      result[key] = value as IconDefinition
    }
  }
  return result
}

/**
 * Combined dictionary of all Font Awesome icons (Brands, Solid, Regular).
 */
export const fontAwesomeIconsMap: Record<string, IconDefinition> = {
  ...extractIcons(brandIcons),
  ...extractIcons(solidIcons),
  ...extractIcons(regularIcons),
}

export type FontAwesomeIconName = keyof typeof fontAwesomeIconsMap

/**
 * Sorted array of all available Font Awesome icon export names.
 */
export const fontAwesomeIconNames = Object.keys(fontAwesomeIconsMap).sort()

/**
 * Payload CMS select field options array for Font Awesome icons.
 */
export const fontAwesomeIconOptions: { label: string; value: string }[] = fontAwesomeIconNames.map(
  (name) => {
    const iconDef = fontAwesomeIconsMap[name]
    const prefixLabel = iconDef.prefix === 'fab' ? 'Brand' : iconDef.prefix === 'far' ? 'Regular' : 'Solid'
    return {
      label: `${name} [${prefixLabel}: ${iconDef.iconName}]`,
      value: name,
    }
  },
)
