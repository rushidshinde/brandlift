export interface RobotsOptions {
  index?: boolean | null
  follow?: boolean | null
}

export interface EffectiveRobots {
  index: boolean
  follow: boolean
}

/**
 * Calculates effective robots settings.
 * Per-page settings can only override global settings if the global setting is true.
 * If global setting is false, per-page settings cannot override it and default to false.
 */
export function getEffectiveRobots(
  globalRobots?: RobotsOptions | null,
  pageRobots?: RobotsOptions | null,
): EffectiveRobots {
  const globalIndex = typeof globalRobots?.index === 'boolean' ? globalRobots.index : true
  const globalFollow = typeof globalRobots?.follow === 'boolean' ? globalRobots.follow : true

  const pageIndex = typeof pageRobots?.index === 'boolean' ? pageRobots.index : true
  const pageFollow = typeof pageRobots?.follow === 'boolean' ? pageRobots.follow : true

  return {
    index: globalIndex ? pageIndex : false,
    follow: globalFollow ? pageFollow : false,
  }
}
