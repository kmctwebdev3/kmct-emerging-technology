/**
 * Recursively analyzes Payload CMS fields to generate dot-notation paths 
 * (e.g. 'layout.image') pointing to all Media relation fields.
 */
export function getMediaPaths(fields: any[], currentPath = ''): string[] {
  let paths: string[] = []

  for (const field of fields) {
    if (field.type === 'upload' && field.relationTo === 'media') {
      paths.push(currentPath ? `${currentPath}.${field.name}` : field.name)
    } else if (field.type === 'relationship') {
      if (field.relationTo === 'media' || (Array.isArray(field.relationTo) && field.relationTo.includes('media'))) {
        paths.push(currentPath ? `${currentPath}.${field.name}` : field.name)
      }
    } else if (field.type === 'richText') {
      // In Lexical rich-text fields, media upload nodes are placed into the JSON AST.
      // Query common direct and nested path targets in MongoDB.
      const basePath = currentPath ? `${currentPath}.${field.name}` : field.name
      paths.push(`${basePath}.root.children.value`)
      paths.push(`${basePath}.root.children.value.id`)
      paths.push(`${basePath}.root.children.children.value`)
      paths.push(`${basePath}.root.children.children.value.id`)
      paths.push(`${basePath}.root.children.fields.id`)
    } else if (field.type === 'array' || field.type === 'group') {
      const newPath = currentPath ? `${currentPath}.${field.name}` : field.name
      paths.push(...getMediaPaths(field.fields, newPath))
    } else if (field.type === 'blocks') {
      const newPath = currentPath ? `${currentPath}.${field.name}` : field.name
      for (const block of field.blocks) {
        paths.push(...getMediaPaths(block.fields, newPath))
      }
    } else if (field.type === 'tabs') {
      for (const tab of field.tabs) {
        if (tab.name) {
          const newPath = currentPath ? `${currentPath}.${tab.name}` : tab.name
          paths.push(...getMediaPaths(tab.fields, newPath))
        } else {
          paths.push(...getMediaPaths(tab.fields, currentPath))
        }
      }
    } else if (field.type === 'row' || field.type === 'collapsible') {
      paths.push(...getMediaPaths(field.fields, currentPath))
    }
  }

  return Array.from(new Set(paths)) // Deduplicate paths
}

/**
 * Recursively inspects a Lexical JSON node tree and extracts all referenced Media IDs.
 * Handles:
 * - standard Lexical upload nodes: { type: 'upload', value: '...' | { id: '...' }, relationTo: 'media' }
 * - Lexical relationship nodes: { type: 'relationship', value: '...', relationTo: 'media' }
 * - Lexical inline blocks / custom block nodes containing media fields
 * - Arbitrarily nested children and fields
 */
export function extractMediaIdsFromLexical(lexicalData: any): string[] {
  const ids = new Set<string>()
  if (!lexicalData) return []

  function extractId(val: any): string | null {
    if (!val) return null
    if (typeof val === 'string') return val
    if (typeof val === 'object') {
      if (val.id) return String(val.id)
      if (val._id) return String(val._id)
      if (val.value) return String(val.value)
      if (val.toString && typeof val.toString === 'function' && val.toString() !== '[object Object]') {
        return val.toString()
      }
    }
    return null
  }

  function traverseNode(node: any) {
    if (!node || typeof node !== 'object') return

    // 1. Direct Lexical Upload Node
    if (node.type === 'upload' && (node.relationTo === 'media' || !node.relationTo)) {
      const id = extractId(node.value) || extractId(node.fields?.id) || extractId(node.id)
      if (id) ids.add(id)
      if (node.fields) {
        traverseNode(node.fields)
      }
    }

    // 2. Lexical Relationship node pointing to media
    if (node.type === 'relationship' && node.relationTo === 'media') {
      const id = extractId(node.value)
      if (id) ids.add(id)
    }

    // 3. Block feature node inside Lexical
    if (node.type === 'block' && node.fields) {
      traverseNode(node.fields)
    }

    // 4. Children array in Lexical AST
    if (Array.isArray(node.children)) {
      for (const child of node.children) {
        traverseNode(child)
      }
    }

    // 5. Any nested objects (e.g. root, custom containers, fields)
    for (const key of Object.keys(node)) {
      if (key !== 'children' && key !== 'parent' && typeof node[key] === 'object' && node[key] !== null) {
        if (node[key]?.relationTo === 'media') {
          const id = extractId(node[key]?.value || node[key]?.id)
          if (id) ids.add(id)
        }
        traverseNode(node[key])
      }
    }
  }

  if (typeof lexicalData === 'object') {
    if (lexicalData.root) {
      traverseNode(lexicalData.root)
    } else {
      traverseNode(lexicalData)
    }
  }

  return Array.from(ids)
}

/**
 * Precisely extracts all Media IDs from a document guided by its exact schema fields,
 * avoiding false positives from unrelated ObjectIds.
 */
export function extractMediaIdsFromFields(doc: any, fields: any[]): string[] {
  const ids = new Set<string>()

  function extractId(val: any): string | null {
    if (!val) return null
    if (typeof val === 'string') return val
    if (typeof val === 'object') {
      if (val.id) return String(val.id)
      if (val.value) return String(val.value) // For polymorphic relations
      if (val.toString) return val.toString() // For MongoDB ObjectId
    }
    return null
  }

  function traverse(data: any, currentFields: any[]) {
    if (!data) return

    for (const field of currentFields) {
      if (field.type === 'upload' && field.relationTo === 'media') {
        const val = data[field.name]
        const id = extractId(val)
        if (id) ids.add(id)
      } else if (field.type === 'relationship') {
        if (field.relationTo === 'media' || (Array.isArray(field.relationTo) && field.relationTo.includes('media'))) {
           const val = data[field.name]
           if (Array.isArray(val)) {
             val.forEach((v: any) => {
               // In polymorphic arrays, structure is { relationTo: '...', value: '...' }
               if (v && v.relationTo === 'media') {
                 const id = extractId(v.value)
                 if (id) ids.add(id)
               } else if (!v.relationTo) {
                 const id = extractId(v)
                 if (id) ids.add(id)
               }
             })
           } else {
             // In polymorphic single, structure is { relationTo: '...', value: '...' }
             if (val && val.relationTo === 'media') {
               const id = extractId(val.value)
               if (id) ids.add(id)
             } else if (val && !val.relationTo) {
               const id = extractId(val)
               if (id) ids.add(id)
             }
           }
        }
      } else if (field.type === 'richText' && data[field.name]) {
        // Recursively inspect the Lexical rich-text AST
        const lexicalIds = extractMediaIdsFromLexical(data[field.name])
        for (const id of lexicalIds) {
          ids.add(id)
        }
      } else if (field.type === 'array' && data[field.name]) {
        const arr = data[field.name]
        if (Array.isArray(arr)) {
          arr.forEach((item: any) => traverse(item, field.fields))
        }
      } else if (field.type === 'group' && data[field.name]) {
        traverse(data[field.name], field.fields)
      } else if (field.type === 'blocks' && data[field.name]) {
        const arr = data[field.name]
        if (Array.isArray(arr)) {
          arr.forEach((blockData: any) => {
            const blockConfig = field.blocks.find((b: any) => b.slug === blockData.blockType)
            if (blockConfig) {
              traverse(blockData, blockConfig.fields)
            }
          })
        }
      } else if (field.type === 'tabs') {
        field.tabs.forEach((tab: any) => {
          if (tab.name) {
             if (data[tab.name]) traverse(data[tab.name], tab.fields)
          } else {
             traverse(data, tab.fields)
          }
        })
      } else if (field.type === 'row' || field.type === 'collapsible') {
        traverse(data, field.fields)
      }
    }
  }

  traverse(doc, fields)
  return Array.from(ids)
}
