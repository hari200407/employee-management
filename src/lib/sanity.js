
import { sanityClient } from 'sanity:client';

// PROJECTS QUERY
export const projectsQuery = `
  *[_type == "project" && defined(slug.current)] | order(number asc) {
    _id,
    title,
    "slug": slug.current,
    category,
    description,
    "image": image.asset->url,
    number,
    tags,
    challenge,
    solution,
    results
  }
`;

export async function getProjects() {
    return await sanityClient.fetch(projectsQuery);
}

// SERVICES QUERY
export const servicesQuery = `
  *[_type == "service" && defined(slug.current)] | order(order asc) {
    _id,
    title,
    "slug": slug.current,
    icon,
    shortDescription,
    description,
    features,
    order
  }
`;

export async function getServices() {
    return await sanityClient.fetch(servicesQuery);
}

// BLOG POSTS QUERY
export const postsQuery = `
  *[_type == "post" && defined(slug.current)] 
  | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    category,
    excerpt,
    "image": mainImage.asset->url,
    publishedAt,
    readTime,
    body
  }
`;

// TESTIMONIALS QUERY
export const testimonialsQuery = `
  *[_type == "testimonial" && featured == true]
  | order(order asc) {
    _id,
    clientName,
    role,
    company,
    quote,
    "avatar": avatar.asset->url,
    rating,
    featured,
    order
  }
`;

export async function getTestimonials() {
    return await sanityClient.fetch(testimonialsQuery);
}


export async function getPosts() {
    return await sanityClient.fetch(postsQuery);
}
