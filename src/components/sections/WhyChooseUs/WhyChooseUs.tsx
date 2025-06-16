'use client'

import React from 'react';
import { Award, Heart, Clock, Shield, Users, Stethoscope } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Typography } from '@/components/core/Typography';
import { Container } from '@/components/core/Container';

const WhyChooseUsSection = () => {
    const advantages = [
        {
            icon: Award,
            title: "Experiență și Expertiza",
            description: "Specialist în chirurgie plastică și reconstructivă cu o vastă experiență în intervenții complexe, recunoscut pentru rezultatele excepționale și tehnicile rafinate."
        },
        {
            icon: Heart,
            title: "Abordare Umană",
            description: "Un medic empatic și răbdător care explică fiecare procedură în detaliu, creând un mediu de încredere și siguranță pentru fiecare pacient."
        },
        {
            icon: Shield,
            title: "Siguranță și Igienă",
            description: "Toate intervențiile se desfășoară în condiții excepționale de igienă, folosind echipamente moderne și respectând cele mai înalte standarde medicale."
        },
        {
            icon: Stethoscope,
            title: "Tehnici Avansate",
            description: "Utilizarea celor mai moderne tehnici chirurgicale care minimizează durerea, reduc timpul de recuperare și lasă cicatrici aproape invizibile."
        },
        {
            icon: Clock,
            title: "Disponibilitate și Promptitudine",
            description: "Răspunde rapid nevoilor pacienților, disponibil atât pentru consultații programate, cât și pentru situații de urgență ce necesită intervenție imediată."
        },
        {
            icon: Users,
            title: "Rezultate Dovedite",
            description: "Mii de pacienți mulțumiți care au beneficiat de servicii medicale de excepție, cu testimoniale ce confirmă profesionalismul și dedicarea totală."
        }
    ];

    return (
        <section className="py-16 bg-white">
            <Container size="xl" padding="md">
                <div className="text-center mb-12">
                    <Typography
                        variant="h2"
                        color="medical-trust"
                        className="mb-4"
                        weight="bold"
                    >
                        De Ce Să Alegeți Dr. Coraiu Claudiu?
                    </Typography>
                    <Typography
                        variant="lead"
                        color="medical-neutral"
                        className="max-w-2xl mx-auto"
                    >
                        Profesionalismul, seriozitatea și dedicarea completă către pacienți fac diferența în calitatea serviciilor medicale oferite
                    </Typography>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {advantages.map((advantage, index) => (
                        <Card
                            key={index}
                            className="group transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-medical-neutral/10 hover:border-medical-primary/30 bg-medical-primary-light"
                        >
                            <CardHeader>
                                <div className="flex items-center justify-center w-12 h-12 bg-medical-primary rounded-lg mb-4 group-hover:bg-medical-secondary transition-colors duration-300">
                                    <advantage.icon className="w-6 h-6 text-white" />
                                </div>

                                <Typography
                                    variant="h4"
                                    color="medical-trust"
                                    className="group-hover:text-medical-primary transition-colors duration-300"
                                    weight="semibold"
                                >
                                    {advantage.title}
                                </Typography>
                            </CardHeader>

                            <CardContent>
                                <Typography
                                    variant="body"
                                    color="medical-neutral"
                                >
                                    {advantage.description}
                                </Typography>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Card className="bg-medical-trust-light max-w-4xl mx-auto border-medical-trust/20">
                        <CardContent className="p-8">
                            <Typography
                                variant="quote"
                                color="medical-trust"
                                className="mb-6 border-l-4 border-medical-primary pl-6"
                                weight="semibold"
                                as="blockquote"
                            >
                                Profesionalismul, seriozitatea, răbdarea ascultării și explicarea problemei vor ghida și vor menține pacientul pe drumul vindecării optime.
                            </Typography>
                            <div className="flex justify-center">
                                <Badge className="bg-medical-primary text-white text-base px-6 py-2 rounded-full">
                                    <Typography variant="small" color="white" weight="medium">
                                        Dr. Coraiu Claudiu - Specialist Chirurgie Plastică și Reconstructivă
                                    </Typography>
                                </Badge>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </Container>
        </section>
    );
};

// Componentă Why Choose Us separată - exportată
export const WhyChooseUsComponent = () => {
    return <WhyChooseUsSection />;
};