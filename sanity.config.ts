
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

import { project } from './src/sanity/schemas/project.js';
import { service } from './src/sanity/schemas/service.js';
import { post } from './src/sanity/schemas/post.js';
import { testimonial } from './src/sanity/schemas/testimonial.js';
import { contactEnquiry } from './src/sanity/schemas/contactEnquiry.js';

export default defineConfig({
    name: 'nexora-studio',
    title: 'Nexora Content Studio',

    projectId: '8fgu3fnr',
    dataset: 'production',

    plugins: [structureTool()],

    schema: {
        types: [
            project,
            service,
            post,
            testimonial,
            contactEnquiry
        ]
    }
});
