
import type { APIRoute } from 'astro';
import { createClient } from '@sanity/client';

export const prerender = false;

const client = createClient({
    projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID,
    dataset: import.meta.env.PUBLIC_SANITY_DATASET,
    apiVersion: '2026-03-01',
    token: import.meta.env.SANITY_API_TOKEN,
    useCdn: false
});

export const POST: APIRoute = async ({ request }) => {
    try {
        const data = await request.json();

        const name = String(data.name || '').trim();
        const email = String(data.email || '').trim();
        const company = String(data.company || '').trim();
        const service = String(data.service || '').trim();
        const message = String(data.message || '').trim();

        if (!name || !email || !message) {
            return new Response(
                JSON.stringify({
                    success: false,
                    message: 'Name, email and message are required.'
                }),
                { status: 400 }
            );
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            return new Response(
                JSON.stringify({
                    success: false,
                    message: 'Please enter a valid email address.'
                }),
                { status: 400 }
            );
        }

        if (
            name.length > 100 ||
            email.length > 254 ||
            company.length > 150 ||
            service.length > 100 ||
            message.length > 5000
        ) {
            return new Response(
                JSON.stringify({
                    success: false,
                    message: 'One or more fields are too long.'
                }),
                { status: 400 }
            );
        }

        await client.create({
            _type: 'contactEnquiry',
            name,
            email,
            company,
            service,
            message,
            status: 'new',
            submittedAt: new Date().toISOString()
        });

        return new Response(
            JSON.stringify({
                success: true,
                message: 'Your enquiry has been submitted successfully.'
            }),
            { status: 201 }
        );

    } catch (error) {
        console.error('Contact form submission failed:', error);

        return new Response(
            JSON.stringify({
                success: false,
                message: 'Unable to submit your enquiry. Please try again later.'
            }),
            { status: 500 }
        );
    }
};
