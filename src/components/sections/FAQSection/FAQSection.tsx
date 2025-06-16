'use client'
import React, { useState } from 'react';
import { ChevronDown, ChevronUp} from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Typography } from '@/components/core/Typography';
import { Container } from '@/components/core/Container';

const FAQSection = () => {
    const [openFAQ, setOpenFAQ] = useState<number | null>(null);

    const faqs = [
        {
            question: "Ce tipuri de intervenții de chirurgie plastică efectuează Dr. Coraiu?",
            answer: "Dr. Coraiu Claudiu este specialist în chirurgie plastică și reconstructivă, efectuând intervenții precum: reconstrucția după traumatisme și accidente, excizii de tumori cutanate cu reconstructie, tratamentul arsurilor și aplicarea grefelor de piele, chirurgia reconstructivă a mâinii și degetelor, precum și alte intervenții de chirurgie plastică reparatorie."
        },
        {
            question: "Unde își desfășoară activitatea Dr. Coraiu?",
            answer: "Dr. Coraiu Claudiu activează la Spitalul Clinic Județean de Urgență Brașov, Secția de Chirurgie Plastică, și oferă consultații private. Programările se pot face telefonic sau prin intermediul site-ului."
        },
        {
            question: "Cât durează procesul de vindecare după o intervenție?",
            answer: "Durata vindecării depinde de tipul intervenției și de particularitățile fiecărui pacient. De exemplu, vindecarea secundară dirijată poate dura 6-8 săptămâni, dar rezultatele sunt excepționale. Dr. Coraiu vă va explica în detaliu procesul de recuperare specific cazului dumneavoastră."
        },
        {
            question: "Sunt dureroase intervențiile de chirurgie plastică?",
            answer: "Dr. Coraiu folosește tehnici moderne care minimizează disconfortul. Majoritatea pacienților raportează că intervențiile sunt 'aproape fără durere'. Se folosește anestezie locală corespunzătoare și tehnici delicate pentru confortul maxim al pacientului."
        },
        {
            question: "Cum mă pot programa pentru o consultație?",
            answer: "Programările se pot face telefonic la numărul de contact sau prin intermediul formularului de pe site. Dr. Coraiu oferă consultații atât la spital, cât și la cabinet privat, adaptându-se nevoilor fiecărui pacient."
        },
        {
            question: "Rămân cicatrici vizibile după intervenții?",
            answer: "Dr. Coraiu este cunoscut pentru 'mâinile de aur' și tehnicile sale rafinate care lasă cicatrici minime sau aproape invizibile. Mulți pacienți raportează că după vindecarea completă, cicatricile sunt extrem de discrete."
        },
        {
            question: "Ce documentație trebuie să aduc la consultație?",
            answer: "Vă rugăm să aduceți: actul de identitate, eventuale analize medicale anterioare, imagistica relevantă (RMN, CT, ecografie), lista medicamentelor pe care le luați și orice documentație medicală legată de problema pentru care vă adresați."
        },
        {
            question: "Dr. Coraiu tratează și cazuri de urgență?",
            answer: "Da, Dr. Coraiu tratează și cazuri de urgență la Spitalul Județean Brașov. Are experiență vastă în tratamentul traumatismelor, arsurilor și amputațiilor accidentale, fiind disponibil pentru situații care necesită intervenție rapidă."
        }
    ];

    const toggleFAQ = (index: number) => {
        setOpenFAQ(openFAQ === index ? null : index);
    };

    return (
        <section className="py-16 bg-medical-neutral-light">
            <Container size="xl" padding="md">
                <div className="text-center mb-12">
                    <Typography
                        variant="h2"
                        color="medical-trust"
                        className="mb-4"
                        weight="bold"
                    >
                        Întrebări Frecvente
                    </Typography>
                    <Typography
                        variant="lead"
                        color="medical-neutral"
                        className="max-w-2xl mx-auto"
                    >
                        Găsiți răspunsuri la cele mai comune întrebări despre serviciile Dr. Coraiu Claudiu
                    </Typography>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <Card key={index} className="transition-all duration-300 hover:shadow-lg border-medical-neutral/20">
                            <Collapsible
                                open={openFAQ === index}
                                onOpenChange={() => toggleFAQ(index)}
                            >
                                <CollapsibleTrigger asChild>
                                    <CardHeader className="cursor-pointer hover:bg-medical-primary-light transition-colors duration-200 pb-4">
                                        <div className="flex justify-between items-center">
                                            <Typography
                                                variant="h5"
                                                color="medical-trust"
                                                className="pr-4 text-left"
                                                weight="semibold"
                                            >
                                                {faq.question}
                                            </Typography>
                                            {openFAQ === index ? (
                                                <ChevronUp className="w-5 h-5 text-medical-primary flex-shrink-0" />
                                            ) : (
                                                <ChevronDown className="w-5 h-5 text-medical-primary flex-shrink-0" />
                                            )}
                                        </div>
                                    </CardHeader>
                                </CollapsibleTrigger>

                                <CollapsibleContent>
                                    <CardContent className="pt-0 border-t border-medical-neutral/10">
                                        <Typography
                                            variant="body"
                                            color="medical-neutral"
                                            className="pt-4"
                                        >
                                            {faq.answer}
                                        </Typography>
                                    </CardContent>
                                </CollapsibleContent>
                            </Collapsible>
                        </Card>
                    ))}
                </div>
            </Container>
        </section>
    );
};

// Componentă FAQ separată - exportată
export const FAQComponent = () => {
    return <FAQSection />;
};