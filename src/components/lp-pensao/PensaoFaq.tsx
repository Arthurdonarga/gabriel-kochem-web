"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "./data";

export function PensaoFaq() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="duvidas" className="scroll-mt-24 py-20 md:py-24 bg-navy-light/25 border-t border-white/5">
            <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
                <div className="text-center mb-12 space-y-3">
                    <span className="text-gold uppercase tracking-[0.22em] text-xs sm:text-sm font-semibold block">
                        Perguntas Frequentes
                    </span>
                    <h2 className="text-3xl md:text-4xl font-serif text-white">
                        Dúvidas comuns sobre{" "}
                        <span className="text-gold italic">Pensão Alimentícia</span>
                    </h2>
                </div>

                <div className="space-y-3">
                    {FAQ_ITEMS.map((item, idx) => {
                        const isOpen = openIndex === idx;
                        return (
                            <div
                                key={item.question}
                                className={`rounded-sm border transition-colors ${
                                    isOpen
                                        ? "bg-navy border-gold/40"
                                        : "bg-navy/70 border-white/10 hover:border-white/25"
                                }`}
                            >
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                                >
                                    <span className="font-serif text-base sm:text-lg text-white">
                                        {item.question}
                                    </span>
                                    <ChevronDown
                                        className={`w-5 h-5 text-gold shrink-0 transition-transform duration-300 ${
                                            isOpen ? "rotate-180" : ""
                                        }`}
                                    />
                                </button>
                                {isOpen && (
                                    <div className="px-6 pb-5 text-sm sm:text-base text-gray-300 leading-relaxed font-light border-t border-white/5 pt-4">
                                        {item.answer}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
