
import { defineType, defineField } from 'sanity';

export const project = defineType({
    name: 'project',
    title: 'Projects',
    type: 'document',

    fields: [
        defineField({
            name: 'title',
            title: 'Project Title',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'slug',
            title: 'URL Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'category',
            title: 'Category',
            type: 'string',
            options: {
                list: [
                    { title: 'Web Development', value: 'Web Development' },
                    { title: 'UI/UX Design', value: 'UI/UX Design' },
                    { title: 'Branding', value: 'Branding' },
                ],
            },
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'description',
            title: 'Short Description',
            type: 'text',
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'image',
            title: 'Project Image',
            type: 'image',
            options: { hotspot: true },
        }),

        defineField({
            name: 'number',
            title: 'Project Number',
            type: 'string',
        }),

        defineField({
            name: 'tags',
            title: 'Technologies / Tags',
            type: 'array',
            of: [{ type: 'string' }],
        }),

        defineField({
            name: 'challenge',
            title: 'Project Challenge',
            type: 'text',
        }),

        defineField({
            name: 'solution',
            title: 'Our Solution',
            type: 'text',
        }),

        defineField({
            name: 'results',
            title: 'Project Results',
            type: 'array',
            of: [{ type: 'string' }],
        }),
    ],
});
