"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
    ArrowRight,
    CheckCircle2,
    Lock,
    Scale,
    Clock,
    MapPin,
    Building2,
} from "lucide-react";
import { ScaleOfJustice } from "@/components/ScaleOfJustice";
import { buildWhatsAppUrl, OAB_NUMBER } from "./data";

export function PensaoHero() {
    const whatsappHref = buildWhatsAppUrl(
        "Olá, Dr. Gabriel Kochem. Estou em Marechal Cândido Rondon/região e preciso de atendimento sobre pensão alimentícia."
    );

    return (
        <section
            id="topo"
            className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-28 pb-16 lg:pt-24 lg:pb-20"
        >
            {/* Background visual matching site identity */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/fundokoche.jpeg"
                    alt="Escritório Gabriel Kochem Advocacia em Marechal Cândido Rondon"
                    fill
                    className="object-cover opacity-25"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/90 via-navy/85 to-navy" />
                <div className="absolute top-1/4 -left-32 w-96 h-96 bg-gold/10 rounded-full blur-[130px] pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-gold/5 rounded-full blur-[140px] pointer-events-none" />
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Copy & Conversion Side */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="lg:col-span-7 min-w-0 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1"
                >
                    <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/25 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
                        <MapPin className="w-4 h-4 text-gold shrink-0" />
                        <span className="text-xs sm:text-sm font-medium text-gold tracking-wide uppercase">
                            Marechal Cândido Rondon e Região • Direito de Família
                        </span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl xl:text-6xl font-serif text-white mb-6 leading-[1.15] tracking-tight drop-shadow-2xl">
                        Advogado de Pensão Alimentícia em{" "}
                        <span className="text-gold italic">Marechal Cândido Rondon</span>
                    </h1>

                    <p className="text-gray-300 text-base sm:text-lg xl:text-xl max-w-2xl mb-8 font-light leading-relaxed">
                        Atuação ágil e estratégica na nossa região para{" "}
                        <strong className="text-white font-medium">fixar alimentos provisórios</strong>,{" "}
                        <strong className="text-white font-medium">cobrar pensão atrasada</strong>,{" "}
                        <strong className="text-white font-medium">revisar valores</strong> ou{" "}
                        <strong className="text-white font-medium">realizar defesa técnica</strong> com atendimento presencial no Centro ou online.
                    </p>

                    {/* Key Trust Bullets */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl mb-8 text-left">
                        <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-sm px-3.5 py-2.5">
                            <Clock className="w-4 h-4 text-gold shrink-0" />
                            <span className="text-xs sm:text-sm text-gray-200">
                                Pedido liminar rápido
                            </span>
                        </div>
                        <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-sm px-3.5 py-2.5">
                            <Lock className="w-4 h-4 text-gold shrink-0" />
                            <span className="text-xs sm:text-sm text-gray-200">
                                Sigilo absoluto
                            </span>
                        </div>
                        <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-sm px-3.5 py-2.5">
                            <Scale className="w-4 h-4 text-gold shrink-0" />
                            <span className="text-xs sm:text-sm text-gray-200">
                                Presencial em MCR e Região
                            </span>
                        </div>
                    </div>

                    {/* Primary & Secondary CTAs */}
                    <div className="flex flex-col sm:flex-row flex-wrap gap-4 w-full sm:w-auto justify-center lg:justify-start mb-7">
                        <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-bold text-xs sm:text-sm uppercase tracking-[0.18em] transition-all duration-300 rounded-sm shadow-[0_0_25px_rgba(22,163,74,0.35)] hover:shadow-[0_0_40px_rgba(22,163,74,0.6)] flex items-center justify-center gap-2.5 group"
                        >
                            <span>Falar com Advogado no WhatsApp</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>

                        <a
                            href="#triagem"
                            className="relative overflow-hidden px-8 py-4 bg-gold hover:bg-white text-navy font-bold text-xs sm:text-sm uppercase tracking-[0.18em] transition-all duration-500 rounded-sm shadow-[0_0_25px_rgba(212,175,55,0.2)] flex items-center justify-center gap-2 group"
                        >
                            <span className="absolute top-0 -left-[150%] h-full w-[150%] block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent pointer-events-none animate-shine-hover" />
                            <span>Avaliar Meu Caso</span>
                        </a>
                    </div>

                    {/* Hook #1 directly in 1st Main Section -> links to Special Office Showcase */}
                    <a
                        href="#escritorio-marechal"
                        className="w-full max-w-xl p-3.5 rounded-sm bg-navy-light/60 hover:bg-navy-light border border-gold/25 hover:border-gold/60 transition-all flex items-center justify-between gap-3 text-left group"
                    >
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-sm overflow-hidden border border-gold/30 relative shrink-0">
                                <Image
                                    src="/images/novafachada/faachada.jpeg"
                                    alt="Fachada do escritório em Marechal Cândido Rondon"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs uppercase tracking-[0.15em] text-gold font-semibold flex items-center gap-1.5">
                                    <Building2 className="w-3.5 h-3.5 shrink-0" />
                                    <span className="truncate">Escritório no Centro de Marechal Cândido Rondon</span>
                                </p>
                                <p className="text-xs text-gray-300 truncate">
                                    Rua 7 de Setembro, 949 (esq. Mercado Cercar) • Conheça o espaço
                                </p>
                            </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gold shrink-0 group-hover:translate-x-1 transition-transform" />
                    </a>

                    <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-gray-400">
                        <span className="inline-flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-gold" />
                            {OAB_NUMBER} • Atendimento presencial e digital na região
                        </span>
                    </div>
                </motion.div>

                {/* Portrait & Brand Frame Side */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                    className="lg:col-span-5 min-w-0 flex justify-center items-center order-1 lg:order-2 px-6 sm:px-8 mt-4 lg:mt-0"
                >
                    <div className="w-full max-w-[280px] sm:max-w-[380px] lg:max-w-[440px] aspect-[4/5] relative group">
                        <div className="absolute inset-0 rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden border border-gold/25 shadow-[0_0_50px_rgba(212,175,55,0.12)]">
                            <Image
                                src="/images/gabriel-2.jpg"
                                alt="Dr. Gabriel Kochem — Advogado de Pensão Alimentícia em Marechal Cândido Rondon"
                                fill
                                className="object-cover object-top transition-transform duration-1000 group-hover:scale-105"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/25 to-transparent z-10 pointer-events-none" />
                        </div>

                        {/* Scale of Justice badge */}
                        <div className="absolute -left-4 -bottom-4 sm:-left-10 sm:-bottom-8 w-24 h-24 sm:w-36 sm:h-36 z-20 pointer-events-none">
                            <div className="absolute inset-0 bg-white/40 blur-2xl rounded-full scale-[0.6] opacity-85" />
                            <ScaleOfJustice className="relative z-10 w-full h-full text-gold drop-shadow-[0_0_25px_rgba(212,175,55,0.55)]" />
                        </div>

                        {/* Floating Identity Card */}
                        <div className="absolute right-3 bottom-4 sm:right-5 sm:bottom-6 z-20 bg-navy-dark/90 backdrop-blur-md border border-gold/30 rounded-sm px-4 py-2.5 shadow-2xl">
                            <p className="font-serif text-sm sm:text-base text-white tracking-wide">
                                Dr. Gabriel Kochem
                            </p>
                            <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
                                {OAB_NUMBER} • MCR - PR
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
