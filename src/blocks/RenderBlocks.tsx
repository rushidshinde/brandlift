import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'
import { ContentBlock } from '@/blocks/Content/Component'
import { HighImpactHero } from '@/heros/HighImpact'
import { MediumImpactHero } from '@/heros/MediumImpact'
import { LowImpactHero } from '@/heros/LowImpact'
import { SliderHero } from '@/heros/SliderHero'
import { BrandLiftHero } from '@/heros/BrandLiftHero'
import { AboutHero } from '@/heros/AboutHero'
import { ServicesHero } from '@/heros/ServicesHero'
import { TrustedByBlock } from '@/blocks/TrustedBy/Component'
import { AboutBlock } from '@/blocks/About/Component'
import { ServicesBlock } from '@/blocks/Services/Component'
import { WhyBrandLiftBlock } from '@/blocks/WhyBrandLift/Component'
import { WhyChooseUsBlock } from '@/blocks/WhyChooseUs/Component'
import { ProcessBlock } from '@/blocks/Process/Component'
import { Process2Block } from '@/blocks/Process2/Component'
import { StatsBlock } from '@/blocks/Stats/Component'
import { TestimonialsBlock } from '@/blocks/Testimonials/Component'
import { FAQBlock } from '@/blocks/FAQ/Component'
import { FinalCTABlock } from '@/blocks/FinalCTA/Component'
import { FinalCTA2Block } from '@/blocks/FinalCTA2/Component'
import { TimelineBlock } from '@/blocks/Timeline/Component'
import { MissionVisionBlock } from '@/blocks/MissionVision/Component'
import { CoreValuesBlock } from '@/blocks/CoreValues/Component'
import { LeadershipBlock } from '@/blocks/Leadership/Component'
import { HTMLEmbedBlock } from '@/blocks/HTMLEmbed/Component'
import { TableBlock } from '@/blocks/Table/Component'

const blockComponents = {
  content: ContentBlock,
  aboutHero: AboutHero,
  brandLiftHero: BrandLiftHero,
  servicesHero: ServicesHero,
  trustedBy: TrustedByBlock,
  about: AboutBlock,
  services: ServicesBlock,
  whyBrandLift: WhyBrandLiftBlock,
  whyChooseUs: WhyChooseUsBlock,
  process: ProcessBlock,
  process2: Process2Block,
  stats: StatsBlock,
  testimonials: TestimonialsBlock,
  faq: FAQBlock,
  finalCTA: FinalCTABlock,
  finalCTA2: FinalCTA2Block,
  timeline: TimelineBlock,
  missionVision: MissionVisionBlock,
  coreValues: CoreValuesBlock,
  leadership: LeadershipBlock,
  htmlEmbed: HTMLEmbedBlock,
  table: TableBlock,
  highImpactHero: HighImpactHero,
  mediumImpactHero: MediumImpactHero,
  lowImpactHero: LowImpactHero,
  sliderHero: SliderHero,
}



const heroBlockTypes = ['aboutHero', 'brandLiftHero', 'servicesHero', 'highImpactHero', 'mediumImpactHero', 'lowImpactHero', 'sliderHero']

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              if (heroBlockTypes.includes(blockType)) {
                return (
                  <Fragment key={index}>
                    {/* @ts-ignore */}
                    <Block {...block} />
                  </Fragment>
                )
              }
              return (
                <Fragment key={index}>
                  {/* @ts-ignore */}
                  <Block {...block} disableInnerContainer />
                </Fragment>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
