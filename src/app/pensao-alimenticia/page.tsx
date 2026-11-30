import type { Metadata } from "next";
import { PensaoLandingClient } from "@/components/lp-pensao/PensaoLandingClient";
import {
    FAQ_ITEMS,
    OAB_NUMBER,
    OFFICE_ADDRESS,
    REGION_CITIES,
} from "@/components/lp-pensao/data";

export const metadata: Metadata = {
    title: "Advogado de Pensão Alimentícia em Marechal Cândido Rondon e Região | Gabriel Kochem",
    description:
        "Advogado especialista em Pensão Alimentícia em Marechal Cândido Rondon e região: pedido liminar de alimentos provisórios, cobrança de atrasados, revisão e defesa. Atendimento presencial no Centro ou online.",
    keywords: [
        "advogado pensão alimentícia Marechal Cândido Rondon",
        "advogado pensão alimentícia região oeste PR",
        "pedir pensão alimentícia Marechal Cândido Rondon",
        "cobrar pensão atrasada Marechal Cândido Rondon",
        "revisão de pensão alimentícia",
        "advogado direito de família Marechal Cândido Rondon",
        "Gabriel Kochem",
    ],
    openGraph: {
        title: "Advogado de Pensão Alimentícia em Marechal Cândido Rondon | Gabriel Kochem",
        description:
            "Atendimento presencial no Centro de Marechal Cândido Rondon e online para toda a região: fixação, cobrança de atrasados, revisão e defesa em pensão alimentícia.",
        url: "https://www.gabrielkochem.adv.br/pensao-alimenticia",
        siteName: "Gabriel Kochem Advocacia",
        locale: "pt_BR",
        type: "website",
        images: [
            {
                url: "/images/gabriel-2.jpg",
                width: 1200,
                height: 630,
                alt: "Dr. Gabriel Kochem — Advogado de Pensão Alimentícia em Marechal Cândido Rondon",
            },
        ],
    },
};

export default function PensaoAlimenticiaPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "LegalService",
                name: "Gabriel Kochem Advocacia — Pensão Alimentícia",
                url: "https://www.gabrielkochem.adv.br/pensao-alimenticia",
                telephone: "+55-45-98802-3369",
                address: {
                    "@type": "PostalAddress",
                    streetAddress: "Rua 7 de Setembro, 949 - Centro",
                    addressLocality: "Marechal Cândido Rondon",
                    addressRegion: "PR",
                    postalCode: "85960-000",
                    addressCountry: "BR",
                },
                areaServed: REGION_CITIES,
                description: `Advocacia especializada em Direito de Família e Pensão Alimentícia em Marechal Cândido Rondon e região (${OAB_NUMBER}). ${OFFICE_ADDRESS}.`,
            },
            {
                "@type": "FAQPage",
                mainEntity: FAQ_ITEMS.map((item) => ({
                    "@type": "Question",
                    name: item.question,
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: item.answer,
                    },
                })),
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <PensaoLandingClient />
        </>
    );
}
