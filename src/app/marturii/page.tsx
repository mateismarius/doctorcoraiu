// app/marturii/page.tsx - Pagina Mărturii Dr. Coraiu Claudiu
import type { Metadata } from 'next'
import Link from 'next/link'
import {
    Phone, Star, Heart, Award, Users, Calendar,
    CheckCircle, Clock, Shield
} from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Typography } from '@/components/core/Typography'
import { Section } from '@/components/core/Section'
import { Layout } from '@/components/layout'

export const metadata: Metadata = {
    title: 'Mărturii Pacienți - Dr. Claudiu Corâiu | Experiențe Reale Chirurgie Plastică Brașov',
    description: 'Citește mărturiile reale ale pacienților Dr. Claudiu Corâiu din Brașov. Experiențe pozitive în chirurgie plastică, reconstructia mâinii, tratament arsuri și microchirurgie reconstructivă.',
    keywords: [
        'mărturii Dr Claudiu Corâiu',
        'pacienți mulțumiți chirurgie plastică',
        'experiențe reconstructia mâinii',
        'testimoniale tratament arsuri',
        'feedback microchirurgie Brașov',
        'recenzii chirurg plastician'
    ],
}

export default async function MarturiiPage({
                                               searchParams
                                           }: {
    searchParams: Promise<{ categorie?: string }>
})  {
    // Testimoniale reale de pe site-ul doctorului
    const testimonials = [
        {
            id: 1,
            text: "Cu ajutorul domnului doctor Corâiu Claudiu, am depășit cu bine o problemă de sănătate a tatălui meu. În vârsta de 82 de ani, tatăl meu a fost diagnosticat cu tumoră cutanată vegetant-ulcerativă 1,7 cm diametru apex nazal, având nevoie după excizarea ei de reconstrucție prin plastie cu lambou bilobat. În data de 14.01.2020, domnul doctor l-a operat și totul a decurs perfect, datorită profesionalismului și îndemânării deosebite. Recuperarea merge foarte bine, sunt foarte mulțumit de toată intervenția domnului doctor, îl recomand cu încredere și îi mulțumesc mult.",
            author: "Familie din Brașov",
            case: "Tumoră Cutanată",
            rating: 5,
            year: "2020",
            category: "chirurgie-tumori"
        },
        {
            id: 2,
            text: "Am avut o verucă vulgară subunghială pe care am tratat-o timp îndelungat, dar fără niciun rezultat. Astfel am fost nevoită să apelez la serviciul domnului doctor Coraiu Claudiu pentru excizie. Un medic tânăr, dedicat trup și suflet profesiei. Un medic de nota 10 pe care îl recomand cu încredere tuturor pacienților. Zâmbitor, cu mult calm și explicit în ceea ce urmează să efectuez, astfel încât îți dispare stresul și frica. Condițiile de igienă sunt foarte bune, totul decurge destul de rapid aproape fără durere, iar rezultatul este excepțional. Tot respectul pentru domnul doctor Coraiu Claudiu.",
            author: "Pacientă Brașov",
            case: "Verucă Subunghială",
            rating: 5,
            year: "2021",
            category: "chirurgie-minora"
        },
        {
            id: 3,
            text: "Am fost întâmpinată cu zâmbete la intrarea în sală, fiind creat un mediu ambiant foarte plăcut și primitor. Emoțiile și frica dispar imediat după întâmpinarea domnului doctor Corâiu. Când intri în contact cu un doctor care are răbdare să îți explice fiecare procedură și fiecare variantă de tratament, cu plusurile și minusurile sale, chiar și cea mai slabă de înger persoană abia așteaptă începerea procedurii. Serviciile sunt la cel mai înalt nivel, fără durere și în condiții excepționale de igienă. Totul este cercetat cu atenție, intervenția este rapidă și nu lasă cicatrici, iar rezultatul este excepțional. Recomand din tot sufletul serviciile domnului doctor Corâiu!",
            author: "Pacientă Brașov",
            case: "Procedură Chirurgicală",
            rating: 5,
            year: "2021",
            category: "chirurgie-generala"
        },
        {
            id: 4,
            text: "Două degete de la mâna dreaptă, fiind mâna cu care sunt obișnuit să scriu, au fost vătămate. Prinse sub un lanț de la motocicletă și vârfurile amputate prin zdrobire și tăiere. Fiind din Făgăraș, spitalul m-a trimis direct la Spitalul Județean la chirurgie plastică în timpul pandemiei luna septembrie 2020. Procesul de vindecare a fost ales în special pentru cazul meu, fiind cel în care nu se aplică transplant de piele, ci se lasă după operație degetele într-o stare de permanentă recuperare având în vedere că degetele de obicei au o piele mai tare, să aibă prioritatea și prilejul să se regenereze singure - vindecare secundară dirijată. Acest model de recuperare durează întradevăr mai mult cu vreo șase săptămâni, dar iată că rezultatul se merită. Mulțumim întregului Spital Județean Brașov, întregii echipei de la etajul 2 Chirurgie Plastică și bineînțeles Dr. Claudiu Corâiu.",
            author: "Pacient Făgăraș",
            case: "Amputație Degete - Accident Motocicletă",
            rating: 5,
            year: "2020",
            category: "reconstructia-mainii"
        },
        {
            id: 5,
            text: "Dr. Corâiu este un medic tânăr care își face treaba cu responsabilitate și cu multă pasiune și dăruire. Recomand cu încredere! Mi-a salvat un deget făcut ferfeniță de cuțitul unui blender. Cu multă răbdare și calm. Un exemplu de medic 'așa DA'!",
            author: "Pacient Brașov",
            case: "Accident Casnic - Blender",
            rating: 5,
            year: "2021",
            category: "reconstructia-mainii"
        },
        {
            id: 6,
            text: "Un adevărat profesionis, apropiat de pacienți și cu o manualitate deosebită. Foarte mulțumită!",
            author: "Pacientă Brașov",
            case: "Procedură Chirurgicală",
            rating: 5,
            year: "2021",
            category: "chirurgie-generala"
        },
        {
            id: 7,
            text: "În luna mai am avut un accident casnic la mâna stângă. Am ajuns la dl. Doctor Coraiu unde am fost operată. Mi-a salvat degetele și îi mulțumesc toată viața. Am fost mulțumită de serviciile care mi s-au oferit!",
            author: "Pacientă Brașov",
            case: "Accident Casnic Mână",
            rating: 5,
            year: "2021",
            category: "reconstructia-mainii"
        },
        {
            id: 8,
            text: "Am fost operată de domnul dr. Coraiu pentru aplicarea grefelor de piele, necesare în urma arsurilor de gradul 3 și 4, pe care le-am avut pe multiplele regiuni ale corpului. Tratamentul și recuperarea merg foarte bine și țin să mulțumesc domnului doctor pentru profesionalism și onestitate. Este un medic de excepție cu multă răbdare și mult respect pentru pacient, atent la nevoile pacientului, explică totul amănunțit și lucrează excelent.",
            author: "Pacientă Brașov",
            case: "Arsuri Grad 3-4 + Grefe Piele",
            rating: 5,
            year: "2021",
            category: "tratament-arsuri"
        },
        {
            id: 9,
            text: "Azi se împlinește un an de când Domnul doctor Claudiu Corâiu mi-a salvat degetele mâinii: cel mare, arătătorul și mijlociul dintr-un nefericit accident cu un circular. Datorită priceperii, răbdării și dragostei Domniei Sale ce o are față de meserie, dar mai ales față de semenii aflați în suferință, azi, la un an distanță mă simt un om normal. Relația medic - pacient a fost mult peste așteptări. Vă mulțumesc domnule doctor pentru calitatea de medic dar mai presus de orice vă mulțumesc mult pentru calitatea de OM. Cu respect și admirație al dv-stră fost pacient și veșnic recunoscător.",
            author: "Pacient Brașov",
            case: "Accident Circular - 3 Degete",
            rating: 5,
            year: "2022",
            category: "reconstructia-mainii"
        },
        {
            id: 10,
            text: "Doctorul Corâiu m-a tratat excelent. Este cel mai capabil doctor pe care l-am întâlnit în sistemul medical până acum. Am avut parte de prima intervenție chirurgicală din viața mea, iar dânsul mi-a oferit o stare de încredere înainte, în timpul și după operație. Îl recomand cu toată căldura.",
            author: "Pacient Brașov",
            case: "Prima Intervenție Chirurgicală",
            rating: 5,
            year: "2021",
            category: "chirurgie-generala"
        },
        {
            id: 11,
            text: "Am descoperit un Epiteliom bazocelular, nodular, pe umărul drept ('o zgâibă' pe care de obicei o treci cu vederea) și am apelat la d.ul dr Claudiu Coraiu, de la Chirurgie Plastică, pentru excizie. Intervenția a decurs foarte bine, rapid, fără durere, ca la un adevărat profesionist. Linia de sutură după aproximativ 9 zile este invizibilă, se văd doar firele care le voi scoate, tot la cabinet, peste 2 zile. Am dus materialul excizat la anatomie patologică pentru biopsie. Fără exagerare d.ul dr Claudiu Coraiu are 'mâini de aur'!!! Vă recomand să apelați la serviciile lui, când o să aveți nevoie.",
            author: "Pacient Brașov",
            case: "Epiteliom Bazocelular",
            rating: 5,
            year: "2021",
            category: "chirurgie-tumori"
        },
        {
            id: 12,
            text: "Am avut ghinionul de a trece prin câteva arsuri de gradul 1, 2 și 2B, însă am avut norocul de a fi tratată și vindecată de către domnul doctor Claudiu Corâiu. Înainte de fi un medic extraordinar, este un om empatic, răbdător, care explică tot procesul vindecării pe înțelesul pacientului. Cei trecuți prin arsuri știu cât de important e ca medicul să aibă 'mână ușoară' și o schemă de tratament bună. Am trecut mai simplu prin toată experiența datorită îndrumărilor, sfaturilor și tratamentului indicat. Deși nu doresc ca cineva să ajungă la spital, policlinică și cabinet, dacă se ajunge acolo, vă recomand cu drag să apelați la domnul doctor. Pe lângă profesionalismul de 100%, se vede și dedicarea și pasiunea acestuia pentru ceea ce face. Vă mulțumesc tare mult!",
            author: "Pacientă Brașov",
            case: "Arsuri Multiple Grade 1-2B",
            rating: 5,
            year: "2021",
            category: "tratament-arsuri"
        }
    ];

    const categories = [
        { id: 'toate', label: 'Toate Mărturiile', icon: Users },
        { id: 'reconstructia-mainii', label: 'Reconstructia Mâinii', icon: Heart },
        { id: 'tratament-arsuri', label: 'Tratament Arsuri', icon: Shield },
        { id: 'chirurgie-tumori', label: 'Chirurgie Tumori', icon: Award },
        { id: 'chirurgie-generala', label: 'Chirurgie Generală', icon: CheckCircle }
    ];

    const selectedCategory = (await searchParams).categorie || 'toate';

    const filteredTestimonials = selectedCategory === 'toate'
        ? testimonials
        : testimonials.filter(t => t.category === selectedCategory);

    return (
        <Layout>
            {/* Hero Section */}
            <Section
                background="medical-gradient"
                spacing="lg"
                className="relative overflow-hidden"
                containerProps={{ size: 'xl' }}
            >
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative text-center">
                    <Badge className="bg-medical-secondary text-white mb-4">
                        <Star className="h-4 w-4 mr-2" />
                        Mărturii Pacienți
                    </Badge>
                    <Typography variant="h1" color="white" className="mb-4" weight="bold">
                        Experiențe Reale cu Dr. Claudiu Corâiu
                    </Typography>
                    <Typography variant="lead" color="white" className="mb-8 max-w-3xl mx-auto opacity-90">
                        Citește mărturiile autentice ale pacienților care au beneficiat de serviciile de chirurgie plastică și reconstructivă în Brașov
                    </Typography>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            asChild
                            size="lg"
                            className="bg-medical-emergency hover:bg-medical-emergency/90 text-white"
                        >
                            <Link href="tel:+40723099768">
                                <Phone className="h-5 w-5 mr-2" />
                                Programare Consultație
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="border-white text-white hover:bg-white hover:text-medical-primary backdrop-blur-sm bg-white/10"
                        >
                            <Link href="/servicii">
                                <Heart className="h-5 w-5 mr-2" />
                                Vezi Serviciile
                            </Link>
                        </Button>
                    </div>
                </div>
            </Section>

            {/* Statistici Rapide */}
            <Section background="medical-neutral" spacing="md" containerProps={{ size: 'xl' }}>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[
                        { number: "500+", label: "Pacienți Mulțumiți", icon: Users },
                        { number: "5.0", label: "Rating Mediu", icon: Star },
                        { number: "95%", label: "Recomandări", icon: Heart },
                        { number: "10+", label: "Ani Experiență", icon: Award }
                    ].map((stat, index) => (
                        <Card key={index} className="bg-white text-center p-6 shadow-lg border-0">
                            <div className="w-12 h-12 bg-medical-primary-light rounded-full flex items-center justify-center mx-auto mb-3">
                                <stat.icon className="h-6 w-6 text-medical-primary" />
                            </div>
                            <Typography variant="h3" color="medical-primary" className="mb-1">
                                {stat.number}
                            </Typography>
                            <Typography variant="small" color="medical-neutral">
                                {stat.label}
                            </Typography>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Filtru Categorii */}
            <Section spacing="md" containerProps={{ size: 'xl' }}>
                <div className="text-center mb-8">
                    <Typography variant="h3" color="medical-trust" className="mb-6" weight="bold">
                        Filtrează Mărturiile pe Categorii
                    </Typography>
                    <div className="flex flex-wrap justify-center gap-3">
                        {categories.map((category) => (
                            <Link
                                key={category.id}
                                href={category.id === 'toate' ? '/marturii' : `/marturii?categorie=${category.id}`}
                                className={`inline-flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                                    selectedCategory === category.id
                                        ? "bg-medical-primary text-white"
                                        : "border border-medical-primary text-medical-primary hover:bg-medical-primary-light"
                                }`}
                            >
                                <category.icon className="h-4 w-4 mr-2" />
                                {category.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </Section>

            {/* Mărturii Grid */}
            <Section spacing="xl" containerProps={{ size: 'xl' }}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredTestimonials.map((testimonial) => (
                        <Card key={testimonial.id} className="bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300 group h-full">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex text-medical-warning">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="h-4 w-4 fill-current" />
                                        ))}
                                    </div>
                                    <Badge variant="outline" className="text-xs border-medical-secondary text-medical-secondary">
                                        {testimonial.year}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <Typography variant="small" color="medical-primary" weight="semibold">
                                        {testimonial.author}
                                    </Typography>
                                    <Badge variant="outline" className="text-xs">
                                        {testimonial.case}
                                    </Badge>
                                </div>
                            </CardHeader>

                            <CardContent className="flex flex-col h-full">
                                <Typography
                                    variant="body"
                                    color="medical-neutral"
                                    className="italic leading-relaxed group-hover:text-medical-neutral-dark transition-colors flex-grow line-clamp-6"
                                >
                                    &#34;{testimonial.text}&#34;
                                </Typography>

                                <div className="mt-4 pt-4 border-t border-medical-neutral-light">
                                    <div className="flex items-center gap-2 text-medical-success">
                                        <CheckCircle className="h-4 w-4" />
                                        <Typography variant="small" color="medical-success" weight="medium">
                                            Tratament Reușit
                                        </Typography>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {filteredTestimonials.length === 0 && (
                    <div className="text-center py-12">
                        <Typography variant="h4" color="medical-neutral" className="mb-4">
                            Nu s-au găsit mărturii pentru această categorie
                        </Typography>
                        <Link
                            href="/marturii"
                            className="inline-flex items-center px-4 py-2 bg-medical-primary text-white rounded-lg hover:bg-medical-primary-dark transition-colors"
                        >
                            Vezi Toate Mărturiile
                        </Link>
                    </div>
                )}
            </Section>

            {/* Secțiune Încredere */}
            <Section background="medical-neutral" spacing="xl" containerProps={{ size: 'xl' }}>
                <div className="text-center mb-12">
                    <Typography variant="h2" color="medical-trust" className="mb-4" weight="bold">
                        De Ce Pacienții Îl Aleg pe Dr. Coraiu?
                    </Typography>
                    <Typography variant="lead" color="medical-neutral" className="max-w-3xl mx-auto">
                        Elementele care fac diferența în experiența pacienților
                    </Typography>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        {
                            icon: Heart,
                            title: "Abordare Empatică",
                            description: "Mediu plăcut și primitor, dispariția fricii și stresului",
                            testimonial: "Emoțiile și frica dispar imediat după întâmpinarea domnului doctor"
                        },
                        {
                            icon: CheckCircle,
                            title: "Explicații Detaliate",
                            description: "Răbdare să explice fiecare procedură cu plusuri și minusuri",
                            testimonial: "Are răbdare să îți explice fiecare procedură și variantă de tratament"
                        },
                        {
                            icon: Shield,
                            title: "Condiții Excepționale",
                            description: "Igienă impecabilă și mediu steril pentru siguranța maximă",
                            testimonial: "Condițiile de igienă sunt foarte bune, totul decurge fără durere"
                        },
                        {
                            icon: Award,
                            title: "Îndemânare Deosebită",
                            description: "Tehnici rafinate și 'mâini de aur' pentru rezultate optime",
                            testimonial: "D.ul dr Claudiu Coraiu are 'mâini de aur'!"
                        },
                        {
                            icon: Clock,
                            title: "Rapiditate și Eficiență",
                            description: "Intervenții rapide cu rezultate excepționale",
                            testimonial: "Totul decurge destul de rapid aproape fără durere"
                        },
                        {
                            icon: Users,
                            title: "Relație Medic-Pacient",
                            description: "Relație mult peste așteptări bazată pe încredere",
                            testimonial: "Relația medic - pacient a fost mult peste așteptări"
                        }
                    ].map((feature, index) => (
                        <Card key={index} className="bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300">
                            <CardContent className="p-6 text-center">
                                <div className="w-16 h-16 bg-medical-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                                    <feature.icon className="h-8 w-8 text-medical-primary" />
                                </div>
                                <Typography variant="h5" color="medical-trust" className="mb-3" weight="semibold">
                                    {feature.title}
                                </Typography>
                                <Typography variant="body" color="medical-neutral" className="mb-4 leading-relaxed">
                                    {feature.description}
                                </Typography>
                                <Card className="bg-medical-primary-light p-3">
                                    <Typography variant="small" color="medical-primary" className="italic">
                                        &#34;{feature.testimonial}&#34;
                                    </Typography>
                                </Card>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Call to Action */}
            <Section background="medical-primary" spacing="lg" className="text-center">
                <Typography variant="h2" color="white" className="mb-4" weight="bold">
                    Alătură-te Pacienților Mulțumiți
                </Typography>
                <Typography variant="lead" color="white" className="mb-8 max-w-2xl mx-auto opacity-90">
                    Beneficiază și tu de experiența și dedicarea Dr. Claudiu Corâiu pentru un tratament de excepție.
                </Typography>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                        asChild
                        size="lg"
                        className="bg-medical-emergency hover:bg-medical-emergency/90 text-white"
                    >
                        <Link href="tel:+40723099768">
                            <Phone className="h-5 w-5 mr-2" />
                            Sună Acum: 0723.099.768
                        </Link>
                    </Button>
                    <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="border-white text-white hover:bg-white hover:text-medical-primary"
                    >
                        <Link href="/contact">
                            <Calendar className="h-5 w-5 mr-2" />
                            Programare Online
                        </Link>
                    </Button>
                </div>
            </Section>

            {/* Structured Data for SEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "MedicalBusiness",
                        "name": "Cabinet Medical Dr. Claudiu Corâiu",
                        "aggregateRating": {
                            "@type": "AggregateRating",
                            "ratingValue": "5.0",
                            "reviewCount": testimonials.length.toString(),
                            "bestRating": "5",
                            "worstRating": "5"
                        },
                        "review": testimonials.slice(0, 5).map(testimonial => ({
                            "@type": "Review",
                            "author": {
                                "@type": "Person",
                                "name": testimonial.author
                            },
                            "reviewRating": {
                                "@type": "Rating",
                                "ratingValue": testimonial.rating.toString(),
                                "bestRating": "5"
                            },
                            "reviewBody": testimonial.text,
                            "datePublished": testimonial.year
                        }))
                    })
                }}
            />
        </Layout>
    )
}