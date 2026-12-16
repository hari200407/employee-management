
import { defineType, defineField } from 'sanity';

export const testimonial = defineType({
    name: 'testimonial',
    title: 'Testimonials',
    type: 'document',

    fields: [
        defineField({
            name: 'clientName',
            title: 'Client Name',
            type: 'string',
            validation: Rule => Rule.required()
        }),

        defineField({
            name: 'role',
            title: 'Client Role',
            type: 'string',
            description: 'Example: CEO, Founder, Marketing Director'
        }),

        defineField({
            name: 'company',
            title: 'Company Name',
            type: 'string'
        }),

        defineField({
            name: 'quote',
            title: 'Testimonial',
            type: 'text',
            rows: 5,
            validation: Rule => Rule.required()
        }),

        defineField({
            name: 'avatar',
            title: 'Client Profile Image',
            type: 'image',
            options: {
                hotspot: true
            }
        }),

        defineField({
            name: 'rating',
            title: 'Rating',
            type: 'number',
            initialValue: 5,
            validation: Rule => Rule.min(1).max(5)
        }),

        defineField({
            name: 'featured',
            title: 'Featured Testimonial',
            type: 'boolean',
            initialValue: true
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
            title: 'clientName',
            subtitle: 'company',
            media: 'avatar'
        }
    }
});
