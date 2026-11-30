"use client";

import Link from "next/link";
import { MapPin, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, OAB_NUMBER } from "./data";

export function LpHeader() {
    const whatsappHref = buildWhatsAppUrl(
        "Olá, Dr. Gabriel Kochem. Gostaria de uma orientação sobre pensão alimentícia em Marechal Cândido Rondon e região."
    );

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-navy/95 backdrop-blur-md border-b border-white/10 shadow-lg">
            <div className="container mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-2 sm:gap-4">
                <Link href="/" className="flex flex-col group min-w-0">
                    <span className="text-base sm:text-2xl font-serif text-gold tracking-wider sm:tracking-widest group-hover:text-gold-light transition-colors truncate">
                        GABRIEL KOCHEM
                    </span>
                    <span className="text-[0.55rem] sm:text-[0.65rem] text-gray-400 tracking-[0.14em] sm:tracking-[0.25em] uppercase truncate">
                        Direito de Família • {OAB_NUMBER}
                    </span>
                </Link>

                <a
                    href="#escritorio-marechal"
                    className="hidden lg:inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-gray-200 hover:text-gold bg-white/5 hover:bg-gold/10 border border-white/10 hover:border-gold/30 px-4 py-2 rounded-full transition-colors"
                >
                    <MapPin className="w-4 h-4 text-gold" />
                    <span>Marechal Cândido Rondon e Região</span>
                </a>

                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <a
                        href="#triagem"
                        className="hidden sm:inline-flex px-4 py-2.5 border border-gold/40 text-gold hover:bg-gold hover:text-navy font-semibold uppercase text-xs tracking-[0.16em] transition-all duration-300 rounded-sm whitespace-nowrap"
                    >
                        Avaliar Caso
                    </a>
                    <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold uppercase text-[11px] sm:text-xs tracking-[0.12em] sm:tracking-[0.16em] transition-all duration-300 rounded-sm shadow-[0_0_20px_rgba(22,163,74,0.3)] hover:shadow-[0_0_30px_rgba(22,163,74,0.5)] whitespace-nowrap shrink-0"
                    >
                        <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                        <span>Falar Agora</span>
                    </a>
                </div>
            </div>
        </header>
    );
}
