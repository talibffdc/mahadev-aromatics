import { z } from "zod"
import { defaultSchema, defineCollection, defineConfig, fields } from "v0-cms/config"

export default defineConfig({
  collections: {
    blog: defineCollection({
      label: "Blog",
      schema: defaultSchema.extend({
        author: fields.text(),
        authorRole: fields.text(),
        readTime: fields.text(),
        category: fields.text(),
        seoTitle: fields.text(),
        focusKeyphrase: fields.text(),
        secondaryKeywords: z.array(z.string()).default([]),
        canonicalUrl: fields.url(),
        imageAltText: fields.text(),
        imageTitle: fields.text(),
        imageDescription: fields.text(),
        openGraphTitle: fields.text(),
        openGraphDescription: fields.text(),
      }),
    }),
  },
})
