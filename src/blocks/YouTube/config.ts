import type { Block } from 'payload'
import { sectionIdField } from '@/fields/sectionId'

export const YouTubeBlock: Block = {
  slug: 'youtube',
  dbName: 'yt_blk',
  interfaceName: 'YouTubeBlock',
  labels: {
    singular: 'YouTube Video',
    plural: 'YouTube Videos',
  },
  imageURL:
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><defs><style>@keyframes pulse{0%,to{opacity:1}50%{opacity:.5}}.skeleton-bright{fill:%23f3f4f6}.skeleton-dim{fill:%233f3f46}</style></defs><rect width="100%" height="100%" style="fill:%230a0a0a"/><g style="animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"><rect x="70" y="80" width="160" height="10" rx="5" style="fill:%2327272a"/><rect x="70" y="110" width="760" height="380" rx="16" style="fill:%2318181b;stroke:%233f3f46;stroke-width:2"/><circle cx="450" cy="300" r="48" style="fill:%23dc2626"/><path d="M438 280l36 20-36 20v-40z" style="fill:%23ffffff"/><rect x="70" y="515" width="280" height="14" rx="4" class="skeleton-bright"/></g></svg>',
  imageAltText: 'YouTube video block preview',
  admin: {
    group: 'Embeds',
  },
  fields: [
    sectionIdField,
    {
      name: 'url',
      type: 'text',
      label: 'YouTube Video URL or ID',
      required: true,
      admin: {
        placeholder: 'https://www.youtube.com/watch?v=... or ogfYd705cRs',
        description:
          'Paste full YouTube video URL (e.g. youtube.com/watch?v=..., youtu.be/..., shorts/...) or 11-character Video ID.',
      },
    },
    {
      name: 'title',
      type: 'text',
      label: 'Video Title / Caption',
      localized: true,
      admin: {
        placeholder: 'Optional video title or caption displayed below video',
      },
    },
    {
      name: 'aspectRatio',
      type: 'select',
      label: 'Aspect Ratio',
      defaultValue: '16/9',
      options: [
        { label: '16:9 (Standard Widescreen)', value: '16/9' },
        { label: '9:16 (Vertical Shorts / Reels)', value: '9/16' },
        { label: '4:3 (Classic)', value: '4/3' },
        { label: '1:1 (Square)', value: '1/1' },
      ],
    },
    {
      name: 'controls',
      type: 'checkbox',
      label: 'Show Player Controls',
      defaultValue: true,
    },
    {
      name: 'autoplay',
      type: 'checkbox',
      label: 'Autoplay Video',
      defaultValue: false,
    },
    {
      name: 'mute',
      type: 'checkbox',
      label: 'Mute Audio',
      defaultValue: false,
    },
    {
      name: 'loop',
      type: 'checkbox',
      label: 'Loop Playback',
      defaultValue: false,
    },
    {
      name: 'rel',
      type: 'checkbox',
      label: 'Show Related Videos from Same Channel Only (rel=0)',
      defaultValue: false,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'startTime',
          type: 'number',
          label: 'Start Time (seconds)',
          admin: {
            placeholder: '0',
          },
        },
        {
          name: 'endTime',
          type: 'number',
          label: 'End Time (seconds)',
          admin: {
            placeholder: '120',
          },
        },
      ],
    },
  ],
}
