
import { defineType, defineField } from 'sanity';

export const contactEnquiry = defineType({
    name: 'contactEnquiry',
    title: 'Contact Enquiries',
    type: 'document',

    fields: [
        defineField({
            name: 'name',
            title: 'Full Name',
            type: 'string',
            validation: Rule => Rule.required()
        }),

        defineField({
            name: 'email',
            title: 'Email Address',
            type: 'string',
            validation: Rule => Rule.required().email()
        }),

        defineField({
            name: 'company',
            title: 'Company',
            type: 'string'
        }),

        defineField({
            name: 'service',
            title: 'Interested Service',
            type: 'string'
        }),

        defineField({
            name: 'message',
            title: 'Project Details',
            type: 'text',
            rows: 5,
            validation: Rule => Rule.required()
        }),

        defineField({
            name: 'status',
            title: 'Enquiry Status',
            type: 'string',
            options: {
                list: [
                    { title: 'New', value: 'new' },
                    { title: 'In Progress', value: 'in-progress' },
                    { title: 'Contacted', value: 'contacted' },
                    { title: 'Closed', value: 'closed' }
                ]
            },
            initialValue: 'new'
        }),

        defineField({
            name: 'submittedAt',
            title: 'Submission Date',
            type: 'datetime',
            initialValue: () => new Date().toISOString()
        })
    ],

    preview: {
        select: {
            title: 'name',
            subtitle: 'email'
        }
    }
});
