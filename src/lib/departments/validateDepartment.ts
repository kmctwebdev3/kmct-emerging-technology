import type { Validate } from 'payload'

/**
 * Robust validator for Department page relationships in Payload CMS.
 * 
 * Solves the Payload Admin React-Select intermediate state bug:
 * When an editor selects an option in the Admin UI, the form state temporarily holds
 * `{ value: 'id', label: 'Title' }`. Payload's default `relationship` validator only checks
 * `typeof val === 'string'` or polymorphic objects for monomorphic relations, causing a false
 * "invalid selection" error on the first submit before the form state normalizes.
 *
 * This validator gracefully extracts the target ID across all formats:
 * - String ID ('6acf5399de62e480c4422acc')
 * - React-Select option object ({ value: '6acf5399de62e480c4422acc', label: 'CSE' })
 * - Populated document object ({ id: '6acf5399de62e480c4422acc' })
 *
 * It safely passes in the browser where `req.payload` is absent, while strictly validating
 * against the database on the server to verify the page exists with `template: 'department'`.
 */
export const validateDepartment = (options?: { required?: boolean }): Validate => {
  return async (value: unknown, validationArgs: any) => {
    const isRequired = options?.required ?? false

    if (!value) {
      if (isRequired) return 'Department is required.'
      return true
    }

    const targetId =
      typeof value === 'object' && value !== null
        ? (value as any).value || (value as any).id || String(value)
        : String(value)

    if (
      !targetId ||
      targetId === 'null' ||
      targetId === 'undefined' ||
      String(targetId).trim().length === 0
    ) {
      if (isRequired) return 'Department is required.'
      return true
    }

    const req = validationArgs?.req
    if (req?.payload) {
      try {
        const page = await req.payload.findByID({
          collection: 'pages',
          id: String(targetId).trim(),
          disableErrors: true,
          depth: 0,
          req,
        })
        if (!page || (page as any).template !== 'department') {
          return 'Selected page is not a valid department.'
        }
      } catch (_err) {
        return 'Selected department could not be found.'
      }
    }

    return true
  }
}
