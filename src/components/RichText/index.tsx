import {
  DefaultNodeTypes,
  SerializedBlockNode,
  SerializedLinkNode,
  type DefaultTypedEditorState,
} from '@payloadcms/richtext-lexical'
import {
  JSXConvertersFunction,
  LinkJSXConverter,
  RichText as ConvertRichText,
} from '@payloadcms/richtext-lexical/react'
import { cn } from '@/lib/utils'
import { HTMLEmbedBlock } from '@/blocks/HTMLEmbed/Component'
import { YouTubeBlock } from '@/blocks/YouTube/Component'
import { TableOnly } from '@/blocks/Table/Component'

type NodeTypes =
  | DefaultNodeTypes
  | SerializedBlockNode

const internalDocToHref = ({ linkNode }: { linkNode: SerializedLinkNode }) => {
  const { value, relationTo } = linkNode.fields.doc!
  if (typeof value !== 'object') {
    throw new Error('Expected value to be an object')
  }

  const docObj = value as Record<string, any>

  if (docObj.fullPath) {
    const rawPath = String(docObj.fullPath)
    return rawPath.startsWith('/') ? rawPath : `/${rawPath}`
  }

  const slug = docObj.slug || ''
  if (relationTo === 'pages') {
    return slug === 'homepage' || slug === 'index' ? '/' : `/${slug}`
  }
  return relationTo ? `/${relationTo}/${slug}` : `/${slug}`
}


const jsxConverters: JSXConvertersFunction<NodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({ internalDocToHref }),
  blocks: {
    htmlEmbed: ({ node }: { node: { fields?: { html?: string } } }) => (
      <HTMLEmbedBlock html={node.fields?.html} />
    ),
    youtube: ({ node }: { node: { fields?: any } }) => (
      <YouTubeBlock {...node.fields} />
    ),
    richTextTable: ({ node }: { node: { fields?: any } }) => (
      <TableOnly {...node.fields} />
    ),
  },
})




type Props = {
  data: DefaultTypedEditorState
  enableGutter?: boolean
  enableProse?: boolean
} & React.HTMLAttributes<HTMLDivElement>

export default function RichText(props: Props) {
  const { className, enableProse = true, enableGutter = true, ...rest } = props
  return (
    <ConvertRichText
      converters={jsxConverters}
      className={cn(
        'payload-richtext',
        {
          container: enableGutter,
          'max-w-none': !enableGutter,
          'mx-auto prose md:prose-md dark:prose-invert': enableProse,
        },
        className,
      )}
      {...rest}
    />
  )
}
