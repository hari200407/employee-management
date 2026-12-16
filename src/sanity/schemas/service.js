
import { defineType, defineField } from 'sanity';

export const service = defineType({
    name: 'service',
    title: 'Services',
    type: 'document',

    fields: [
        defineField({
            name: 'title',
            title: 'Service Title',
            type: 'string',
            validation: (Rule) => Rule.required()
        }),

        defineField({
            name: 'slug',
            title: 'URL Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96
            },
            validation: (Rule) => Rule.required()
        }),

        defineField({
            name: 'icon',
            title: 'Icon',
            type: 'string',
            description: 'Enter an icon name, for example: code, palette, or lightbulb.'
        }),

        defineField({
            name: 'shortDescription',
            title: 'Short Description',
            type: 'text',
            rows: 3,
            validation: (Rule) => Rule.required()
        }),

        defineField({
            name: 'description',
            title: 'Full Description',
            type: 'text',
            rows: 5
        }),

        defineField({
            name: 'features',
            title: 'Key Features',
            type: 'array',
            of: [{ type: 'string' }]
        }),

        defineField({
            name: 'order',
            title: 'Display Order',
            type: 'number',
            initialValue: 1
        })
    ],

    preview: {
        select: {
            title: 'title',
            subtitle: 'shortDescription'
        }
    }
});
