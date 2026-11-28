import { revalidateAfterChange } from './revalidate'

/**
 * Collection hook trigger executed whenever a document is published or updated.
 * Leverages native Next.js revalidateTag and revalidatePath for targeted cache invalidation.
 */
export const onPublishAfterChange = revalidateAfterChange

