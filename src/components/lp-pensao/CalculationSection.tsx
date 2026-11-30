"use client";

import { Scale, Info } from "lucide-react";
import { TRINOMIO_PILLARS, CALCULATION_MYTHS } from "./data";

export function CalculationSection() {
    return (
        <section id="calculo" className="scroll-mt-24 py-20 md:py-24 bg-navy relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
                    <span className="text-gold uppercase tracking-[0.22em] text-xs sm:text-sm font-semibold block">
                        Critérios Legais
                    </span>
                    <h2 className="text-3xl md:text-5xl font-serif text-white">
                        Como a Justiça define o{" "}
                        <span className="text-gold italic">valor da pensão?</span>
                    </h2>
                    <p className="text-gray-400 text-base sm:text-lg font-light">
                        Não existe fórmula automática na lei. O juiz decide com base no equilíbrio entre três pilares fundamentais:
                    </p>
                </div>

                {/* Trinômio */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
                    {TRINOMIO_PILLARS.map((pillar) => (
                        <div
                            key={pillar.step}
                            className="p-7 rounded-sm bg-navy-light/50 border border-gold/20 relative overflow-hidden"
                        >
                            <span className="font-serif text-5xl text-gold/15 font-bold absolute top-4 right-5 select-none">
                                {pillar.step}
                            </span>
                            <div className="w-10 h-1 bg-gold mb-5" />
                            <h3 className="text-xl font-serif text-white mb-3">
                                {pillar.title}
                            </h3>
                            <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light">
                                {pillar.desc}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Practical Realities */}
                <div className="bg-white/5 border border-white/10 rounded-sm p-7 sm:p-10">
                    <div className="flex items-center gap-3 mb-7">
                        <Scale className="w-6 h-6 text-gold shrink-0" />
                        <h3 className="text-2xl font-serif text-white">
                            O que você precisa saber na prática
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {CALCULATION_MYTHS.map((item) => (
                            <div
                                key={item.title}
                                className="flex items-start gap-3.5 p-4 rounded-sm bg-navy-dark/50 border border-white/5"
                            >
                                <Info className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-base font-semibold text-white mb-1.5">
                                        {item.title}
                                    </h4>
                                    <p className="text-sm text-gray-300 leading-relaxed font-light">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
