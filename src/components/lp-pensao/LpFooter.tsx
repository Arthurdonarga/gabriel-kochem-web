import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight, Instagram, Linkedin } from "lucide-react";
import {
    buildWhatsAppUrl,
    OAB_NUMBER,
    OFFICE_ADDRESS,
    OFFICE_EMAIL,
    OFFICE_PHONE_DISPLAY,
} from "./data";

export function LpFooter() {
    const finalWhatsappHref = buildWhatsAppUrl(
        "Olá, Dr. Gabriel Kochem. Li as informações da página de pensão alimentícia e gostaria de atendimento."
    );

    return (
        <footer className="bg-navy-dark border-t border-white/10">
            {/* Final High-Conversion Banner */}
            <div className="py-20 border-b border-white/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-navy/60 to-navy-dark pointer-events-none" />
                <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center max-w-3xl">
                    <span className="text-gold uppercase tracking-[0.22em] text-xs font-semibold block mb-4">
                        Atendimento Imediato
                    </span>
                    <h2 className="text-3xl md:text-5xl font-serif text-white mb-6 leading-tight">
                        Garanta segurança jurídica para você e para{" "}
                        <span className="text-gold italic">quem você ama</span>
                    </h2>
                    <p className="text-gray-300 text-base sm:text-lg font-light mb-9 leading-relaxed">
                        Converse agora com o escritório pelo WhatsApp. Atendimento sigiloso, ágil e com orientação clara sobre os próximos passos do seu caso.
                    </p>
                    <a
                        href={finalWhatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-3 px-9 py-4 bg-green-600 hover:bg-green-700 text-white font-bold text-xs sm:text-sm uppercase tracking-[0.18em] rounded-sm shadow-[0_0_30px_rgba(22,163,74,0.4)] hover:shadow-[0_0_45px_rgba(22,163,74,0.65)] transition-all group"
                    >
                        <Phone className="w-5 h-5" />
                        <span>Iniciar Atendimento no WhatsApp</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>

            {/* Footer Info */}
            <div className="container mx-auto px-4 sm:px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-white/5">
                    <div>
                        <p className="font-serif text-xl text-gold tracking-widest mb-1">
                            GABRIEL KOCHEM
                        </p>
                        <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-4">
                            Assessoria Jurídica • {OAB_NUMBER}
                        </p>
                        <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
                            Conteúdo informativo em conformidade com o Provimento 205/2021 da OAB. Cada caso é analisado individualmente conforme suas provas e circunstâncias legais.
                        </p>
                    </div>

                    <div className="space-y-3 text-sm">
                        <p className="text-xs uppercase tracking-[0.18em] text-gold font-semibold">
                            Canais Diretos
                        </p>
                        <a
                            href={finalWhatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2.5 text-gray-300 hover:text-gold transition-colors"
                        >
                            <Phone className="w-4 h-4 text-gold" />
                            <span>{OFFICE_PHONE_DISPLAY}</span>
                        </a>
                        <a
                            href={`mailto:${OFFICE_EMAIL}`}
                            className="flex items-center gap-2.5 text-gray-300 hover:text-gold transition-colors"
                        >
                            <Mail className="w-4 h-4 text-gold" />
                            <span>{OFFICE_EMAIL}</span>
                        </a>
                        <div className="flex items-start gap-2.5 text-gray-300">
                            <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                            <span>{OFFICE_ADDRESS}</span>
                        </div>
                    </div>

                    <div className="space-y-3 text-sm">
                        <p className="text-xs uppercase tracking-[0.18em] text-gold font-semibold">
                            Navegação
                        </p>
                        <div className="flex flex-col gap-2 text-gray-400">
                            <a href="#situacoes" className="hover:text-gold transition-colors">
                                Situações Atendidas
                            </a>
                            <a href="#escritorio-marechal" className="hover:text-gold transition-colors">
                                Escritório em Marechal C. Rondon
                            </a>
                            <a href="#calculo" className="hover:text-gold transition-colors">
                                Como a Pensão é Calculada
                            </a>
                            <a href="#triagem" className="hover:text-gold transition-colors">
                                Triagem Rápida de Caso
                            </a>
                            <a href="#duvidas" className="hover:text-gold transition-colors">
                                Perguntas Frequentes
                            </a>
                            <Link href="/localizacao" className="hover:text-gold transition-colors">
                                Página de Localização Completa
                            </Link>
                            <Link href="/" className="hover:text-gold transition-colors">
                                Site Institucional Completo
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="pt-8 pb-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500 flex-wrap">
                    <p>
                        © {new Date().getFullYear()} Gabriel Kochem. {OAB_NUMBER}. Todos os direitos reservados.
                    </p>
                    <div className="flex items-center gap-5">
                        <a
                            href="https://instagram.com/advgabrielkochem"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-gold transition-colors flex items-center gap-1.5"
                        >
                            <Instagram size={18} />
                            <span>@advgabrielkochem</span>
                        </a>
                        <a
                            href="https://www.linkedin.com/in/gabriel-matheus-kochem-7a4871369"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="hover:text-gold transition-colors"
                        >
                            <Linkedin size={18} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
