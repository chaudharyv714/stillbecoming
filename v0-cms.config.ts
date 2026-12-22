import { z } from "zod"
import { defaultSchema, defineCollection, defineConfig, fields } from "v0-cms/config"

const legOptions = [
  "Cochin — the start",
  "Coast road north",
  "Goa",
  "Over the Ghats",
  "Bangalore",
  "Back to Cochin",
] as const

export default defineConfig({
  collections: {
    "trip-memories": defineCollection({
      label: "Unplanned South — road log",
      titleField: "title",
      sortBy: "day",
      sortOrder: "asc",
      layout: ["title", "leg", "day", "place", "date", "status", "image", "caption", "description", "body"],
      schema: defaultSchema.extend({
        status: z.enum(["draft", "published"]).default("published").meta({ title: "Status" }),
        leg: z.enum(legOptions).meta({ title: "Leg of the route" }),
        day: z.number().int().min(0).max(30).meta({ title: "Trip day" }),
        place: fields.text().meta({ title: "Place" }),
        caption: fields.text().optional().meta({ title: "Photo caption" }),
      }),
    }),
  },
})
