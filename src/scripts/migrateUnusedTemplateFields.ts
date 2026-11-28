import { getPayload } from 'payload'
import configPromise from '../payload.config'

const TEMPLATE_TO_UNSET_FIELDS: Record<string, string[]> = {
  about: ['home', 'contactTemplate', 'layout', 'department'],
  home: ['about', 'contactTemplate', 'layout', 'department'],
  contact: ['about', 'home', 'layout', 'department'],
  department: ['about', 'home', 'contactTemplate', 'layout'],
}

export async function migrateUnusedTemplateFields() {
  const payload = await getPayload({ config: configPromise })

  console.log('[Migration] Starting cleanup of legacy unused template fields in Pages collection...')

  const mongoDb = (payload.db as any).connection?.db
  if (!mongoDb) {
    console.error('[Migration Error] Direct MongoDB connection not available on payload.db')
    return
  }

  const pagesCollection = mongoDb.collection('pages')

  let totalUpdated = 0

  // 1. Clean Template Pages
  for (const [templateKey, fieldsToUnset] of Object.entries(TEMPLATE_TO_UNSET_FIELDS)) {
    const unsetPayload: Record<string, 1> = {}
    for (const f of fieldsToUnset) {
      unsetPayload[f] = 1
    }

    const result = await pagesCollection.updateMany(
      { pageType: 'template', template: templateKey },
      { $unset: unsetPayload },
    )

    console.log(`[Migration] Cleaned template "${templateKey}" pages: ${result.modifiedCount} modified`)
    totalUpdated += result.modifiedCount
  }

  // 2. Clean Custom Pages
  const customResult = await pagesCollection.updateMany(
    { pageType: 'custom' },
    { $unset: { about: 1, home: 1, contactTemplate: 1, template: 1 } },
  )
  console.log(`[Migration] Cleaned custom pages: ${customResult.modifiedCount} modified`)
  totalUpdated += customResult.modifiedCount

  console.log(`[Migration] Completed. Total legacy documents updated: ${totalUpdated}`)
}

if (import.meta.url === `file://${process.argv[1]}`) {
  migrateUnusedTemplateFields()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('[Migration Error]', err)
      process.exit(1)
    })
}
