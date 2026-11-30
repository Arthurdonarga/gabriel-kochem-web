"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    FilePlus2,
    Gavel,
    SlidersHorizontal,
    ShieldAlert,
    Check,
    ArrowRight,
    MapPin,
} from "lucide-react";
import { SITUATIONS, buildWhatsAppUrl, type SituationItem } from "./data";

const ICONS: Record<SituationItem["id"], typeof FilePlus2> = {
    fixar: FilePlus2,
    cobrar: Gavel,
    revisar: SlidersHorizontal,
    defesa: ShieldAlert,
};

interface SituationsGridProps {
    onSelectForTriage?: (situationId: SituationItem["id"]) => void;
}

export function SituationsGrid({ onSelectForTriage }: SituationsGridProps) {
    return (
        <section
            id="situacoes"
            className="scroll-mt-24 py-20 md:py-24 bg-navy-light/35 border-t border-white/5 relative"
        >
            <div className="container mx-auto px-4 sm:px-6">
                <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
                    <span className="text-gold uppercase tracking-[0.22em] text-xs sm:text-sm font-semibold block">
                        Soluções em Marechal Cândido Rondon e Região
                    </span>
                    <h2 className="text-3xl md:text-5xl font-serif text-white leading-tight">
                        Em qual situação você está{" "}
                        <span className="text-gold italic">hoje?</span>
                    </h2>
                    <p className="text-gray-400 text-base sm:text-lg font-light">
                        Cada demanda de pensão alimentícia exige uma estratégia própria. Selecione seu cenário ou visite nosso escritório no Centro.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    {SITUATIONS.map((item, idx) => {
                        const Icon = ICONS[item.id];
                        return (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.5, delay: idx * 0.08 }}
                                className="group flex flex-col justify-between p-7 sm:p-9 rounded-sm bg-navy border border-white/10 hover:border-gold/40 transition-all duration-300 shadow-xl"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-4 mb-6">
                                        <div className="w-12 h-12 rounded-sm bg-gold/10 border border-gold/25 flex items-center justify-center group-hover:scale-105 transition-transform">
                                            <Icon className="w-6 h-6 text-gold" />
                                        </div>
                                        <span className="text-[11px] uppercase tracking-[0.2em] text-gold bg-gold/10 border border-gold/20 px-3 py-1 rounded-full">
                                            {item.badge}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-serif text-white mb-3 group-hover:text-gold transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 font-light">
                                        {item.subtitle}
                                    </p>

                                    <ul className="space-y-3 mb-8">
                                        {item.highlights.map((bullet) => (
                                            <li
                                                key={bullet}
                                                className="flex items-start gap-2.5 text-sm text-gray-300"
                                            >
                                                <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                                                <span>{bullet}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                                    <a
                                        href={buildWhatsAppUrl(item.whatsappMessage)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold text-xs uppercase tracking-[0.16em] rounded-sm transition-all"
                                    >
                                        <span>{item.ctaLabel}</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </a>

                                    {onSelectForTriage && (
                                        <a
                                            href="#triagem"
                                            onClick={() => onSelectForTriage(item.id)}
                                            className="inline-flex items-center justify-center px-4 py-3.5 border border-white/15 hover:border-gold text-gray-200 hover:text-gold text-xs uppercase tracking-[0.15em] rounded-sm transition-colors"
                                        >
                                            Triagem rápida
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Strong Editorial Hook Banner inside 2nd Main Section -> Special Marechal Office Section */}
                <div className="mt-10 rounded-sm bg-gradient-to-r from-navy-dark via-navy to-navy-dark border border-gold/30 p-6 sm:p-8 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
                        <div className="relative w-28 h-20 rounded-sm overflow-hidden border border-gold/40 shrink-0 shadow-lg">
                            <Image
                                src="/images/novafachada/faachada.jpeg"
                                alt="Escritório Gabriel Kochem em Marechal Cândido Rondon"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="space-y-1.5 min-w-0">
                            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-gold font-semibold">
                                <MapPin className="w-3.5 h-3.5" />
                                Atendimento Presencial Exclusivo na Região
                            </span>
                            <h3 className="text-xl sm:text-2xl font-serif text-white">
                                Prefere conversar pessoalmente em{" "}
                                <span className="text-gold italic">Marechal Cândido Rondon?</span>
                            </h3>
                            <p className="text-sm text-gray-300 font-light max-w-2xl">
                                Temos estrutura física reservada no Centro (Rua 7 de Setembro, 949 — esquina do Mercado Cercar) para receber você e sua família com privacidade acústica e sigilo total.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
                        <a
                            href="#escritorio-marechal"
                            className="w-full sm:w-auto px-6 py-3.5 bg-gold hover:bg-white text-navy font-bold text-xs uppercase tracking-[0.16em] rounded-sm transition-colors text-center whitespace-nowrap flex items-center justify-center gap-2"
                        >
                            <span>Conhecer o Escritório</span>
                            <ArrowRight className="w-4 h-4" />
                        </a>
                        <Link
                            href="/localizacao"
                            className="w-full sm:w-auto px-5 py-3.5 border border-white/20 hover:border-gold text-gray-200 hover:text-gold text-xs uppercase tracking-[0.15em] rounded-sm transition-colors text-center whitespace-nowrap"
                        >
                            Página de Localização
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
