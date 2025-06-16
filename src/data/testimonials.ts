// src/data/testimonials.ts
export interface Testimonial {
    id: string
    text: string
    author: string
    location: string
    case: string
    caseType: 'accident-munca' | 'accident-casnic' | 'arsuri' | 'tumori' | 'microchirurgie'
    rating: number
    date: string
    verified: boolean
    featured: boolean
    serviceId?: string
}

export const testimonials: Testimonial[] = [
    {
        id: '1',
        text: "Două degete de la mâna dreaptă au fost amputate într-un accident cu motocicleta. Dr. Corâiu a ales vindecarea secundară dirijată și rezultatul este extraordinar. După 6 săptămâni, recuperarea este completă.",
        author: "Ioan M.",
        location: "Făgăraș",
        case: "Accident Muncă",
        caseType: 'accident-munca',
        rating: 5,
        date: "2024-09-15",
        verified: true,
        featured: true,
        serviceId: 'reconstructia-mainii'
    },
    {
        id: '2',
        text: "Mi-a salvat degetele mâinii după un accident casnic. Degetul făcut ferfeniță de cuțitul unui blender a fost reconstruit perfect. Dr. Corâiu are cu adevărat 'mâini de aur'!",
        author: "Maria S.",
        location: "Brașov",
        case: "Accident Casnic",
        caseType: 'accident-casnic',
        rating: 5,
        date: "2024-10-22",
        verified: true,
        featured: true,
        serviceId: 'reconstructia-mainii'
    },
    {
        id: '3',
        text: "Arsuri de gradul 3 și 4 pe multiple regiuni ale corpului. Grefele de piele aplicate de Dr. Corâiu au fost perfecte. Tratamentul și recuperarea merg foarte bine. Un medic de excepție!",
        author: "Andrei P.",
        location: "Brașov",
        case: "Tratament Arsuri",
        caseType: 'arsuri',
        rating: 5,
        date: "2024-08-10",
        verified: true,
        featured: true,
        serviceId: 'tratament-arsuri'
    },
    {
        id: '4',
        text: "Epiteliom bazocelular pe umăr excizat perfect. Intervenția a fost rapidă, fără durere, iar cicatricea este aproape invizibilă. Recomand cu încredere serviciile Dr. Corâiu!",
        author: "Elena R.",
        location: "Brașov",
        case: "Tumor Cutanat",
        caseType: 'tumori',
        rating: 5,
        date: "2024-11-05",
        verified: true,
        featured: true,
        serviceId: 'chirurgie-tumori-cutanate'
    },
    {
        id: '5',
        text: "După un accident cu fierăstrăul, am avut leziuni severe la nervi și tendoane. Microchirurgia Dr. Corâiu mi-a dat înapoi funcționalitatea mâinii. Sunt recunoscător pentru profesionalismul său.",
        author: "Gheorghe T.",
        location: "Codlea",
        case: "Microchirurgie",
        caseType: 'microchirurgie',
        rating: 5,
        date: "2024-07-18",
        verified: true,
        featured: false,
        serviceId: 'microchirurgie'
    }
]

// Funcții helper pentru testimonials
export const getTestimonialById = (id: string): Testimonial | undefined => {
    return testimonials.find(testimonial => testimonial.id === id)
}

export const getFeaturedTestimonials = (limit: number = 4): Testimonial[] => {
    return testimonials
        .filter(testimonial => testimonial.featured)
        .slice(0, limit)
}

export const getTestimonialsByService = (serviceId: string): Testimonial[] => {
    return testimonials.filter(testimonial => testimonial.serviceId === serviceId)
}

export const getTestimonialsByType = (caseType: Testimonial['caseType']): Testimonial[] => {
    return testimonials.filter(testimonial => testimonial.caseType === caseType)
}

export const getVerifiedTestimonials = (): Testimonial[] => {
    return testimonials.filter(testimonial => testimonial.verified)
}
