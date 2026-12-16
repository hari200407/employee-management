
import { defineType, defineField } from 'sanity';

export const post = defineType({
    name: 'post',
    title: 'Blog Posts',
    type: 'document',

    fields: [
        defineField({
            name: 'title',
            title: 'Article Title',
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
            name: 'category',
            title: 'Category',
            type: 'string',
            options: {
                list: [
                    { title: 'Technology', value: 'Technology' },
                    { title: 'Design', value: 'Design' },
                    { title: 'Business', value: 'Business' },
                    { title: 'Digital Strategy', value: 'Digital Strategy' }
                ]
            },
            validation: (Rule) => Rule.required()
        }),

        defineField({
            name: 'excerpt',
            title: 'Short Description',
            type: 'text',
            rows: 3,
            validation: (Rule) => Rule.required()
        }),

        defineField({
            name: 'mainImage',
            title: 'Article Cover Image',
            type: 'image',
            options: {
                hotspot: true
            }
        }),

        defineField({
            name: 'publishedAt',
            title: 'Published Date',
            type: 'datetime',
            initialValue: () => new Date().toISOString()
        }),

        defineField({
            name: 'readTime',
            title: 'Reading Time',
            type: 'string',
            description: 'Example: 5 min read'
        }),

        defineField({
            name: 'body',
            title: 'Article Content',
            type: 'array',
            of: [
                { type: 'block' }
            ]
        })
    ],

    preview: {
        select: {
            title: 'title',
            subtitle: 'category',
            media: 'mainImage'
        }
    }
});
