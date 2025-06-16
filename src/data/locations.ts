// src/data/locations.ts
export interface Location {
    id: string
    name: string
    type: 'cabinet-privat' | 'spital' | 'clinica'
    address: {
        street: string
        city: string
        county: string
        postalCode: string
        country: string
    }
    contact: {
        phone: string
        email?: string
        website?: string
    }
    schedule: {
        [key: string]: {
            open: string
            close: string
            closed?: boolean
        }
    }
    services: string[]
    features: string[]
    emergency: boolean
    icon: string
    color: 'primary' | 'emergency' | 'secondary'
    coordinates: {
        lat: number
        lng: number
    }
    description: string
}

export const locations: Location[] = [
    {
        id: 'cabinet-rmn',
        name: 'Cabinet Privat RMN Diagnostica',
        type: 'cabinet-privat',
        address: {
            street: 'str. Hermann Oberth nr 8',
            city: 'Brașov',
            county: 'Brașov',
            postalCode: '500297',
            country: 'România'
        },
        contact: {
            phone: '+40723099768',
            email: 'contact@doctorcoraiu.ro',
            website: 'https://doctorcoraiu.ro'
        },
        schedule: {
            'Luni': { open: '08:00', close: '18:00' },
            'Marți': { open: '08:00', close: '18:00' },
            'Miercuri': { open: '08:00', close: '18:00' },
            'Joi': { open: '08:00', close: '18:00' },
            'Vineri': { open: '08:00', close: '18:00' },
            'Sâmbătă': { open: '09:00', close: '14:00' },
            'Duminică': { open: '00:00', close: '00:00', closed: true }
        },
        services: [
            'Consultații chirurgie plastică',
            'Mici intervenții ambulatorii',
            'Controluri post-operatorii',
            'Consultații de specialitate'
        ],
        features: [
            'Parcare gratuită',
            'Acces persoane cu dizabilități',
            'Condiții de igienă superioare',
            'Echipamente moderne',
            'Program flexibil'
        ],
        emergency: false,
        icon: '🏥',
        color: 'primary',
        coordinates: {
            lat: 45.6427,
            lng: 25.5887
        },
        description: 'Cabinet medical privat cu condiții de înaltă calitate pentru consultații și intervenții ambulatorii.'
    },
    {
        id: 'spital-judetean',
        name: 'Spitalul Clinic Județean de Urgență Brașov',
        type: 'spital',
        address: {
            street: 'Calea București nr 25-27',
            city: 'Brașov',
            county: 'Brașov',
            postalCode: '500326',
            country: 'România'
        },
        contact: {
            phone: '+40268320022',
            email: 'contact@spitalbrasov.ro',
            website: 'https://spitalbrasov.ro'
        },
        schedule: {
            'Luni': { open: '00:00', close: '23:59' },
            'Marți': { open: '00:00', close: '23:59' },
            'Miercuri': { open: '00:00', close: '23:59' },
            'Joi': { open: '00:00', close: '23:59' },
            'Vineri': { open: '00:00', close: '23:59' },
            'Sâmbătă': { open: '00:00', close: '23:59' },
            'Duminică': { open: '00:00', close: '23:59' }
        },
        services: [
            'Urgențe chirurgicale 24/7',
            'Intervenții complexe',
            'Internări și spitalizare',
            'Microchirurgie specializată',
            'Chirurgie plastică reconstructivă'
        ],
        features: [
            'Urgențe 24/7',
            'Bloc operator modern',
            'ATI specialized',
            'Echipă multidisciplinară',
            'Aparatură de ultimă generație'
        ],
        emergency: true,
        icon: '🚑',
        color: 'emergency',
        coordinates: {
            lat: 45.6579,
            lng: 25.6012
        },
        description: 'Secția de Chirurgie Plastică și Reconstructivă, Etajul 2. Urgențe chirurgicale și intervenții complexe 24/7.'
    }
]

// Funcții helper pentru locations
export const getLocationById = (id: string): Location | undefined => {
    return locations.find(location => location.id === id)
}

export const getEmergencyLocations = (): Location[] => {
    return locations.filter(location => location.emergency)
}

export const getLocationsByType = (type: Location['type']): Location[] => {
    return locations.filter(location => location.type === type)
}

export const isLocationOpen = (locationId: string, day?: string, time?: string): boolean => {
    const location = getLocationById(locationId)
    if (!location) return false

    const currentDay = day || new Date().toLocaleDateString('ro-RO', { weekday: 'long' })
    const currentTime = time || new Date().toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' })

    const schedule = location.schedule[currentDay]
    if (!schedule || schedule.closed) return false

    return currentTime >= schedule.open && currentTime <= schedule.close
}