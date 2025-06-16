// src/data/index.ts
export * from './services'
export * from './testimonials'
export * from './locations'
export * from './doctor'

// Re-export pentru ușurința de utilizare
export { services, getFeaturedServices } from './services'
export { testimonials, getFeaturedTestimonials } from './testimonials'
export { locations, getEmergencyLocations } from './locations'
export { doctor } from './doctor'