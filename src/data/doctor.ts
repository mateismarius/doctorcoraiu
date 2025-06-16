export interface Doctor {
    id: string
    name: string
    title: string
    specializations: string[]
    experience: {
        years: number
        patientsHelped: number
        successRate: number
        locationsCount: number
    }
    education: {
        degree: string
        university: string
        year: number
    }[]
    certifications: string[]
    memberships: string[]
    languages: string[]
    bio: {
        short: string
        full: string
        mission: string
    }
    contact: {
        phone: string
        email: string
    }
    socialMedia?: {
        facebook?: string
        linkedin?: string
        youtube?: string
    }
    avatar: string
    gallery: string[]
}

export const doctor: Doctor = {
    id: 'claudiu-coraiu',
    name: 'Dr. Claudiu Corâiu',
    title: 'Medic Specialist Chirurg Plastician',
    specializations: [
        'Microchirurgie Reconstructivă',
        'Chirurgia Mâinii și Antebrațului',
        'Tratamentul Arsurilor',
        'Chirurgia Tumorilor Cutanate',
        'Chirurgie Plastică Reparatorie'
    ],
    experience: {
        years: 12,
        patientsHelped: 500,
        successRate: 95,
        locationsCount: 2
    },
    education: [
        {
            degree: 'Doctor în Medicină',
            university: 'Universitatea de Medicină și Farmacie',
            year: 2008
        },
        {
            degree: 'Specialist Chirurgie Plastică',
            university: 'Residency Program Chirurgie Plastică',
            year: 2013
        }
    ],
    certifications: [
        'Membru Societatea Română de Chirurgie Plastică',
        'Certificare Microchirurgie Reconstructivă',
        'Curs Avansat Chirurgia Mâinii',
        'Certificare Tratament Arsuri'
    ],
    memberships: [
        'Societatea Română de Chirurgie Plastică',
        'Asociația Română de Microchirurgie',
        'Colegiul Medicilor din România'
    ],
    languages: ['Română', 'Engleză', 'Franceză'],
    bio: {
        short: 'Chirurg plastician cu specializare în microchirurgia reconstructivă a mâinii și antebrațului în Brașov.',
        full: 'Dr. Claudiu Corâiu este chirurg plastician cu o experiență de peste 12 ani în domeniul microchirurgiei reconstructive. Specializat în tratamentul traumatismelor complexe ale mâinii și antebrațului, Dr. Corâiu și-a dedicat cariera ajutorării pacienților să își recapete funcționalitatea și încrederea în sine.',
        mission: 'Profesionalismul, seriozitatea, răbdarea ascultării și explicarea problemei, vor ghida și vor menține pacientul pe drumul vindecării optime.'
    },
    contact: {
        phone: '+40723099768',
        email: 'contact@doctorcoraiu.ro'
    },
    avatar: '/doctor-claudiu-coraiu.jpg',
    gallery: [
        '/gallery/doctor-1.jpg',
        '/gallery/cabinet-1.jpg',
        '/gallery/equipment-1.jpg'
    ]
}