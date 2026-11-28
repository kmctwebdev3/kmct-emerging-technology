import React from 'react'
import { JSXConvertersFunction, RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedHeadingNode } from '@payloadcms/richtext-lexical'
import { slugify } from '@/lib/slug/slugify'

type Props = {
  className?: string
  data: any
}

function extractText(node: any): string {
  if (!node) return ''
  if (node.type === 'text') return node.text || ''
  if (node.children && Array.isArray(node.children)) {
    return node.children.map(extractText).join('')
  }
  return ''
}

const customConverters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  heading: ({ node, nodesToJSX }) => {
    const headingNode = node as SerializedHeadingNode
    const text = extractText(headingNode)
    const id = text ? slugify(text) : undefined
    const Tag = headingNode.tag as React.ElementType
    
    return (
      <Tag id={id} className="scroll-mt-32">
        {nodesToJSX({ nodes: headingNode.children })}
      </Tag>
    )
  },
})

export default function RichText(props: Props) {
  const { className, data } = props

  if (!data) return null

  return (
    <div className={['rich-text', className].filter(Boolean).join(' ')}>
      <LexicalRichText data={data} converters={customConverters} />
    </div>
  )
}
