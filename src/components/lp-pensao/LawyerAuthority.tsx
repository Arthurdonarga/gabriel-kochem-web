import Image from "next/image";
import { CheckCircle, MapPin, Globe, Scale } from "lucide-react";
import { OAB_NUMBER, OFFICE_ADDRESS } from "./data";

export function LawyerAuthority() {
    return (
        <section className="py-20 md:py-24 bg-navy relative overflow-hidden border-t border-white/5">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 max-w-6xl mx-auto">
                    {/* Portrait side */}
                    <div className="w-full lg:w-5/12 relative group">
                        <div className="relative h-[440px] sm:h-[520px] w-full rounded-sm overflow-hidden border border-gold/25 shadow-2xl">
                            <Image
                                src="/images/portrait-kochem.jpg"
                                alt="Dr. Gabriel Kochem — Advogado"
                                fill
                                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-60" />
                        </div>
                        <div className="hidden sm:block absolute -bottom-5 -right-5 w-20 h-20 border-r-2 border-b-2 border-gold/50 pointer-events-none" />
                        <div className="hidden sm:block absolute -top-5 -left-5 w-20 h-20 border-l-2 border-t-2 border-gold/50 pointer-events-none" />
                    </div>

                    {/* Text side */}
                    <div className="w-full lg:w-7/12 space-y-6">
                        <div className="space-y-2">
                            <span className="text-gold uppercase tracking-[0.22em] text-xs sm:text-sm font-semibold block">
                                Conheça quem conduzirá o seu caso
                            </span>
                            <h2 className="text-3xl md:text-5xl font-serif text-white leading-tight">
                                Dr. Gabriel <span className="text-gold italic">Kochem</span>
                            </h2>
                            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold pt-1">
                                <Scale className="w-4 h-4" />
                                <span>{OAB_NUMBER}</span>
                            </div>
                        </div>

                        <p className="text-gray-300 text-base sm:text-lg leading-relaxed font-light border-l-2 border-gold pl-5">
                            Atuação técnica, estratégica e sensível às particularidades de cada família. Em causas de pensão alimentícia, cada dia faz diferença — por isso trabalhamos com rigor probatório e agilidade desde o primeiro contato.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                            {[
                                "Atendimento humanizado e sigiloso",
                                "Estratégia focada em liminar rápida",
                                "Atuação na Comarca de Marechal C. Rondon",
                                "Atendimento presencial e digital na região",
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-3 text-gray-200 text-sm sm:text-base">
                                    <CheckCircle className="text-gold w-4 h-4 shrink-0" />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                            <div className="p-4 rounded-sm bg-white/5 border border-white/10 flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-1">
                                        Escritório no Centro
                                    </p>
                                    <p className="text-xs sm:text-sm text-gray-300">
                                        {OFFICE_ADDRESS}
                                    </p>
                                </div>
                            </div>
                            <div className="p-4 rounded-sm bg-white/5 border border-white/10 flex items-start gap-3">
                                <Globe className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-1">
                                        Cobertura Regional
                                    </p>
                                    <p className="text-xs sm:text-sm text-gray-300">
                                        Marechal Cândido Rondon, Quatro Pontes, Nova Santa Rosa, Mercedes, Pato Bragado, Entre Rios, Toledo e Guaíra.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
