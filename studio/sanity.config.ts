import {defineConfig, type Template} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {structure} from './structure'
import {documentInternationalization} from '@sanity/document-internationalization'
import {schemaTypes} from './schemaTypes'
import {baseLanguage, languages} from './languages'

/** Document types written once per language, linked as translations. */
const LOCALIZED_TYPES = ['article']

export default defineConfig({
  name: 'default',
  title: 'Legacy Magazine',

  projectId: 'pns2r1fr',
  dataset: 'production',

  plugins: [
    structureTool({structure}),
    // One document per language, linked by a shared translation record.
    // Adds a "Translations" menu to each article to create or open the other
    // language versions side by side.
    documentInternationalization({
      supportedLanguages: languages,
      schemaTypes: LOCALIZED_TYPES,
    }),
    // GROQ query playground, useful for checking what the website will get.
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    // A "new article" always starts in the base language; translations are
    // created from the article itself so they stay linked.
    templates: (prev): Template[] => [
      ...prev,
      ...LOCALIZED_TYPES.map((schemaType) => ({
        id: `${schemaType}-${baseLanguage}`,
        title: `Article (${languages.find((l) => l.id === baseLanguage)?.title})`,
        schemaType,
        parameters: [{name: 'language', type: 'string'}],
        value: ({language}: {language: string}) => ({language}),
      })),
    ],
  },

  document: {
    newDocumentOptions: (prev) => [
      // Drop the default entries: they'd create articles with no language.
      // Drop comments too: only readers create those, from the website.
      ...prev.filter((item) => !LOCALIZED_TYPES.includes(item.templateId) && item.templateId !== 'comment'),
      ...LOCALIZED_TYPES.map((schemaType) => ({
        templateId: `${schemaType}-${baseLanguage}`,
        parameters: {language: baseLanguage},
      })),
    ],
  },
})
