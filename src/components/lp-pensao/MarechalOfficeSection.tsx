import Image from "next/image";
import Link from "next/link";
import {
    MapPin,
    Clock,
    Navigation,
    ExternalLink,
    Phone,
    Shield,
    Compass,
    Building2,
} from "lucide-react";
import {
    buildWhatsAppUrl,
    GOOGLE_MAPS_EMBED_URL,
    GOOGLE_MAPS_URL,
    OFFICE_ADDRESS,
    OFFICE_HOURS,
    OFFICE_REFERENCE,
    REGION_CITIES,
    WAZE_URL,
} from "./data";

export function MarechalOfficeSection() {
    const visitWhatsappHref = buildWhatsAppUrl(
        "Olá, Dr. Gabriel Kochem. Gostaria de agendar um atendimento presencial no escritório em Marechal Cândido Rondon sobre pensão alimentícia."
    );

    return (
        <section
            id="escritorio-marechal"
            className="scroll-mt-24 py-20 md:py-24 bg-navy-dark border-y border-gold/20 relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-gold/5 rounded-full blur-[130px] pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-6xl">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
                    <span className="inline-flex items-center gap-2 text-gold uppercase tracking-[0.22em] text-xs sm:text-sm font-semibold">
                        <Building2 className="w-4 h-4" />
                        <span>Escritório em Marechal Cândido Rondon - PR</span>
                    </span>
                    <h2 className="text-3xl md:text-5xl font-serif text-white leading-tight">
                        Estrutura Física para Receber{" "}
                        <span className="text-gold italic">Você e Sua Família</span>
                    </h2>
                    <p className="text-gray-300 text-base sm:text-lg font-light">
                        Questões de pensão alimentícia exigem confiança e discrição. Contamos com escritório próprio no Centro de Marechal Cândido Rondon para atendimento presencial ou suporte ágil em toda a região.
                    </p>
                </div>

                {/* Real Office Photo Gallery (Facade + Interior) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-12">
                    {/* Main Facade Photo */}
                    <div className="md:col-span-7 min-w-0 relative aspect-[16/10] md:aspect-auto md:min-h-[380px] rounded-sm overflow-hidden border border-gold/30 group shadow-2xl">
                        <Image
                            src="/images/novafachada/faachada.jpeg"
                            alt="Fachada do Escritório Gabriel Kochem Advocacia em Marechal Cândido Rondon"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/20 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                            <div>
                                <span className="text-[11px] uppercase tracking-[0.2em] text-gold font-semibold block">
                                    Fachada — Centro
                                </span>
                                <p className="font-serif text-lg sm:text-xl text-white">
                                    Rua 7 de Setembro, 949
                                </p>
                            </div>
                            <span className="hidden sm:inline-block text-xs bg-navy-dark/85 border border-gold/30 text-gold px-3 py-1 rounded-sm">
                                Esquina do Mercado Cercar
                            </span>
                        </div>
                    </div>

                    {/* Two Interior Photos */}
                    <div className="md:col-span-5 min-w-0 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-5">
                        <div className="relative aspect-[16/10] md:aspect-[16/9] rounded-sm overflow-hidden border border-white/15 group shadow-xl">
                            <Image
                                src="/images/interno/office-1.jpeg"
                                alt="Sala de atendimento privativa do escritório Gabriel Kochem"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-transparent to-transparent" />
                            <div className="absolute bottom-3 left-3 right-3">
                                <p className="text-xs uppercase tracking-[0.16em] text-gold font-semibold">
                                    Atendimento Reservado
                                </p>
                                <p className="text-xs text-gray-200">
                                    Ambiente confortável e sigiloso
                                </p>
                            </div>
                        </div>

                        <div className="relative aspect-[16/10] md:aspect-[16/9] rounded-sm overflow-hidden border border-white/15 group shadow-xl">
                            <Image
                                src="/images/interno/office-3.jpeg"
                                alt="Estrutura interna Gabriel Kochem Advocacia"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-transparent to-transparent" />
                            <div className="absolute bottom-3 left-3 right-3">
                                <p className="text-xs uppercase tracking-[0.16em] text-gold font-semibold">
                                    Estrutura Completa
                                </p>
                                <p className="text-xs text-gray-200">
                                    Fácil acesso e estacionamento próximo
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Details + Interactive Map Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    {/* Left Info Card */}
                    <div className="lg:col-span-5 min-w-0 bg-navy border border-white/10 rounded-sm p-6 sm:p-8 flex flex-col justify-between space-y-6">
                        <div className="space-y-6">
                            <div className="flex items-start gap-3.5">
                                <div className="w-10 h-10 rounded-sm bg-gold/10 border border-gold/25 flex items-center justify-center shrink-0">
                                    <MapPin className="w-5 h-5 text-gold" />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-[0.18em] text-gold font-semibold mb-1">
                                        Endereço Central
                                    </p>
                                    <p className="font-serif text-lg text-white">
                                        {OFFICE_ADDRESS}
                                    </p>
                                    <p className="text-xs text-gray-400 mt-0.5">
                                        {OFFICE_REFERENCE}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3.5">
                                <div className="w-10 h-10 rounded-sm bg-gold/10 border border-gold/25 flex items-center justify-center shrink-0">
                                    <Clock className="w-5 h-5 text-gold" />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-[0.18em] text-gold font-semibold mb-1">
                                        Horário de Atendimento
                                    </p>
                                    <p className="text-sm text-white font-medium">
                                        {OFFICE_HOURS}
                                    </p>
                                    <p className="text-xs text-gray-400 mt-0.5">
                                        Plantão de urgências via WhatsApp
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3.5">
                                <div className="w-10 h-10 rounded-sm bg-gold/10 border border-gold/25 flex items-center justify-center shrink-0">
                                    <Shield className="w-5 h-5 text-gold" />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-[0.18em] text-gold font-semibold mb-2">
                                        Cidades Atendidas na Região
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {REGION_CITIES.map((city) => (
                                            <span
                                                key={city}
                                                className="text-[11px] bg-white/5 border border-white/10 text-gray-200 px-2.5 py-1 rounded-sm"
                                            >
                                                {city}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-white/10">
                            <a
                                href={visitWhatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-3.5 px-5 bg-green-600 hover:bg-green-700 text-white font-bold text-xs uppercase tracking-[0.16em] rounded-sm transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(22,163,74,0.3)]"
                            >
                                <Phone className="w-4 h-4" />
                                <span>Agendar Atendimento Presencial</span>
                            </a>

                            <div className="grid grid-cols-2 gap-2.5">
                                <a
                                    href={GOOGLE_MAPS_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="py-2.5 px-3 bg-gold hover:bg-white text-navy font-bold text-[11px] uppercase tracking-wider rounded-sm transition-colors flex items-center justify-center gap-1.5"
                                >
                                    <Navigation className="w-3.5 h-3.5" />
                                    <span>Google Maps</span>
                                </a>
                                <a
                                    href={WAZE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="py-2.5 px-3 border border-white/20 hover:border-gold text-gray-200 hover:text-gold font-bold text-[11px] uppercase tracking-wider rounded-sm transition-colors flex items-center justify-center gap-1.5"
                                >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                    <span>Abrir Waze</span>
                                </a>
                            </div>

                            <Link
                                href="/localizacao"
                                className="block text-center text-xs text-gold hover:text-white transition-colors pt-1 underline underline-offset-4"
                            >
                                Ver página completa do escritório e localização →
                            </Link>
                        </div>
                    </div>

                    {/* Right Map Embed */}
                    <div className="lg:col-span-7 min-w-0 h-[320px] lg:h-[460px] rounded-sm overflow-hidden border border-gold/25 bg-navy relative shadow-2xl">
                        <iframe
                            src={GOOGLE_MAPS_EMBED_URL}
                            className="w-full h-full border-0 grayscale-[35%] contrast-110 hover:grayscale-0 transition-all duration-700"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Mapa do Escritório Gabriel Kochem em Marechal Cândido Rondon"
                        />
                        <div className="absolute bottom-3 left-3 bg-navy-dark/90 backdrop-blur-md px-3 py-1.5 border border-white/10 rounded-sm flex items-center gap-2 text-[10px] text-gray-300 uppercase tracking-widest pointer-events-none">
                            <Compass className="w-3.5 h-3.5 text-gold" />
                            <span>Centro • Marechal Cândido Rondon - PR</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
