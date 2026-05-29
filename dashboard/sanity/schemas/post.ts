import { defineType, defineField, defineArrayMember } from 'sanity'

export const postSchema = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    // ── Core ──────────────────────────────────────────────
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required().max(80),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
      description: 'Short summary shown on cards and in meta description.',
      validation: (Rule) => Rule.required().max(200),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'readTime',
      title: 'Read Time (minutes)',
      type: 'number',
      description: 'Estimated minutes to read. E.g. 5',
    }),

    // ── Relations ─────────────────────────────────────────
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{ type: 'author' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: (Rule) => Rule.required(),
    }),

    // ── Media ─────────────────────────────────────────────
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),

    // ── Body ──────────────────────────────────────────────
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'H2', value: 'h2' },
            { title: 'H3', value: 'h3' },
            { title: 'H4', value: 'h4' },
            { title: 'Pull Quote', value: 'blockquote' },
          ],
          marks: {
            decorators: [
              { title: 'Strong', value: 'strong' },
              { title: 'Emphasis', value: 'em' },
              { title: 'Code', value: 'code' },
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'External Link',
                fields: [
                  { name: 'href', type: 'url', title: 'URL' },
                  { name: 'blank', type: 'boolean', title: 'Open in new tab', initialValue: true },
                ],
              },
            ],
          },
        }),
        // Code block — rendered as terminal widget on frontend
        defineArrayMember({
          type: 'object',
          name: 'codeBlock',
          title: 'Code Block',
          fields: [
            { name: 'language', type: 'string', title: 'Language', description: 'e.g. bash, typescript, python, groq' },
            { name: 'code', type: 'text', title: 'Code', rows: 10 },
            { name: 'filename', type: 'string', title: 'Filename (optional)' },
          ],
          preview: {
            select: { title: 'language', subtitle: 'filename' },
            prepare({ title, subtitle }: any) {
              return { title: `Code: ${title || 'unknown'}`, subtitle: subtitle || '' }
            },
          },
        }),
        // Callout box
        defineArrayMember({
          type: 'object',
          name: 'callout',
          title: 'Callout Box',
          fields: [
            {
              name: 'type',
              type: 'string',
              title: 'Callout Type',
              options: {
                list: [
                  { title: 'Note', value: 'note' },
                  { title: 'Key Insight', value: 'insight' },
                  { title: 'Warning', value: 'warning' },
                  { title: 'Data Point', value: 'data' },
                ],
              },
            },
            { name: 'text', type: 'text', title: 'Text', rows: 3 },
          ],
          preview: {
            select: { title: 'type', subtitle: 'text' },
            prepare({ title, subtitle }: any) {
              return { title: `Callout: ${title}`, subtitle }
            },
          },
        }),
        // Image inside body
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', type: 'string', title: 'Alt Text' },
            { name: 'caption', type: 'string', title: 'Caption' },
          ],
        }),
      ],
    }),

    // ── Flags ─────────────────────────────────────────────
    defineField({
      name: 'featuredPost',
      title: 'Featured Post',
      type: 'boolean',
      description: 'Pin this post to the top of the Insights index.',
      initialValue: false,
    }),
    defineField({
      name: 'aiCited',
      title: 'AI Cited',
      type: 'boolean',
      description: 'Mark if this post has been cited as a primary source by an AI answer engine.',
      initialValue: false,
    }),

    // ── Taxonomy ──────────────────────────────────────────
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),

    // ── SEO ───────────────────────────────────────────────
    defineField({
      name: 'seoTitle',
      title: 'SEO Title',
      type: 'string',
      description: 'Defaults to article title if left blank. Max 60 chars.',
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO Description',
      type: 'text',
      rows: 2,
      description: 'Defaults to excerpt if left blank. Max 160 chars.',
      validation: (Rule) => Rule.max(160),
    }),
  ],
  orderings: [
    { title: 'Newest First', name: 'publishedAtDesc', by: [{ field: 'publishedAt', direction: 'desc' }] },
    { title: 'Oldest First', name: 'publishedAtAsc', by: [{ field: 'publishedAt', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'category.title', media: 'coverImage' },
  },
})
