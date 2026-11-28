import { slugify } from '../slug/slugify'

export interface HeadingMeta {
  id: string
  text: string
  level: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

/**
 * Extracts text content from a lexical node's children recursively
 */
function extractTextFromNode(node: any): string {
  if (!node) return ''
  if (node.type === 'text') return node.text || ''
  if (node.children && Array.isArray(node.children)) {
    return node.children.map(extractTextFromNode).join('')
  }
  return ''
}

/**
 * Recursively scans a Lexical JSON tree for heading nodes and returns them
 */
export function extractHeadings(lexicalData: any): HeadingMeta[] {
  const headings: HeadingMeta[] = []

  function traverse(node: any) {
    if (!node) return

    if (node.type === 'heading' && node.tag) {
      const text = extractTextFromNode(node)
      if (text) {
        headings.push({
          id: slugify(text),
          text,
          level: node.tag,
        })
      }
    }

    if (node.children && Array.isArray(node.children)) {
      node.children.forEach(traverse)
    }
  }

  if (lexicalData && lexicalData.root) {
    traverse(lexicalData.root)
  } else if (lexicalData && Array.isArray(lexicalData.children)) {
    traverse(lexicalData)
  }

  return headings
}
