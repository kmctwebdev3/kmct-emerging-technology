import type { TemplateDefinition } from '../types'
import { newsAndEventsFields } from './fields'
import { newsAndEventsDefaults } from './defaults'

import { resolveNewsAndEventsData } from './resolve'
import { newsAndEventsSections } from './sections'
import type { GroupField } from 'payload'

export const newsAndEventsTemplate: TemplateDefinition<typeof newsAndEventsDefaults> = {
  key: 'news-and-events',
  label: 'News and Events Template',
  defaults: newsAndEventsDefaults,
  resolve: resolveNewsAndEventsData,
  sections: newsAndEventsSections,
  fields: {
    name: 'news-and-events',
    type: 'group',
    admin: {
      condition: (data: any) =>
        data?.pageType === 'template' && data?.template === 'news-and-events',
    },
    fields: newsAndEventsFields,
  } as GroupField,
}

export * from './resolve'
