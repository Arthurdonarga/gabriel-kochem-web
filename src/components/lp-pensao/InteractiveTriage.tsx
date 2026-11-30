"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { buildWhatsAppUrl, type SituationItem } from "./data";

const SITUATION_OPTIONS: { id: SituationItem["id"]; label: string }[] = [
    { id: "fixar", label: "Pedir / Fixar pensão pela 1ª vez" },
    { id: "cobrar", label: "Cobrar pensão que está atrasada" },
    { id: "revisar", label: "Aumentar ou reduzir o valor atual" },
    { id: "defesa", label: "Exoneração ou defesa em cobrança" },
];

const DECISION_OPTIONS = [
    "Ainda não há decisão judicial (acordo verbal ou sem acordo)",
    "Já existe decisão judicial ou acordo homologado",
    "Recebi intimação / processo recentemente",
];

const INCOME_OPTIONS = [
    "Carteira assinada (CLT) / Servidor público",
    "Autônomo / Empresário / Sem registro formal",
    "Não sei informar com certeza",
];

interface InteractiveTriageProps {
    situation: SituationItem["id"];
    onSituationChange: (situation: SituationItem["id"]) => void;
}

export function InteractiveTriage({
    situation,
    onSituationChange,
}: InteractiveTriageProps) {
    const [decisionStatus, setDecisionStatus] = useState(DECISION_OPTIONS[0]);
    const [incomeProfile, setIncomeProfile] = useState(INCOME_OPTIONS[0]);
    const [name, setName] = useState("");
    const [city, setCity] = useState("");
    const [notes, setNotes] = useState("");

    const situationLabel =
        SITUATION_OPTIONS.find((item) => item.id === situation)?.label ?? "";

    const composedMessage = [
        "Olá, Dr. Gabriel Kochem. Fiz a triagem rápida na página de Pensão Alimentícia:",
        `• Demanda: ${situationLabel}`,
        `• Situação atual: ${decisionStatus}`,
        `• Perfil de renda: ${incomeProfile}`,
        name.trim() ? `• Nome: ${name.trim()}` : null,
        city.trim() ? `• Cidade/UF: ${city.trim()}` : null,
        notes.trim() ? `• Resumo: ${notes.trim()}` : null,
    ]
        .filter(Boolean)
        .join("\n");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        window.open(buildWhatsAppUrl(composedMessage), "_blank", "noopener,noreferrer");
    };

    return (
        <section
            id="triagem"
            className="scroll-mt-24 py-20 md:py-24 bg-navy-dark border-y border-white/10 relative overflow-hidden"
        >
            <div className="absolute -left-24 top-1/2 -translate-y-1/2 w-80 h-80 bg-gold/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start max-w-6xl mx-auto">
                    {/* Left context */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/25 rounded-full px-4 py-1.5">
                            <Sparkles className="w-4 h-4 text-gold" />
                            <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">
                                Triagem Direcionada
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-4xl font-serif text-white leading-tight">
                            Prepare seu atendimento em{" "}
                            <span className="text-gold italic">30 segundos</span>
                        </h2>

                        <p className="text-gray-300 font-light leading-relaxed">
                            Selecione os pontos abaixo para gerar um resumo organizado do seu caso. Ao clicar no botão, seu WhatsApp abre com a mensagem pronta para agilizar a análise inicial.
                        </p>

                        <div className="space-y-3 pt-2">
                            {[
                                "Atendimento direto sem formulários longos",
                                "Total sigilo e confidencialidade profissional",
                                "Presencial em Marechal Cândido Rondon ou online na região",
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-3 text-sm text-gray-200">
                                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right interactive card */}
                    <form
                        onSubmit={handleSubmit}
                        className="lg:col-span-7 bg-navy border border-gold/25 rounded-sm p-6 sm:p-8 shadow-2xl space-y-6"
                    >
                        {/* Step 1 */}
                        <div>
                            <label className="block text-xs uppercase tracking-[0.18em] text-gold font-semibold mb-3">
                                1. Qual é o seu objetivo hoje?
                            </label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {SITUATION_OPTIONS.map((opt) => {
                                    const active = situation === opt.id;
                                    return (
                                        <button
                                            key={opt.id}
                                            type="button"
                                            onClick={() => onSituationChange(opt.id)}
                                            className={`text-left px-4 py-3 rounded-sm border text-sm transition-all cursor-pointer ${
                                                active
                                                    ? "bg-gold/15 border-gold text-white font-medium shadow-[0_0_15px_rgba(212,175,55,0.15)]"
                                                    : "bg-white/5 border-white/10 text-gray-300 hover:border-gold/40"
                                            }`}
                                        >
                                            {opt.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label
                                    htmlFor="triage-decision"
                                    className="block text-xs uppercase tracking-[0.18em] text-gold font-semibold mb-2"
                                >
                                    2. Situação judicial
                                </label>
                                <select
                                    id="triage-decision"
                                    value={decisionStatus}
                                    onChange={(e) => setDecisionStatus(e.target.value)}
                                    className="w-full max-w-full bg-navy-dark border border-white/15 focus:border-gold rounded-sm px-3.5 py-3 text-sm text-white outline-none"
                                >
                                    {DECISION_OPTIONS.map((opt) => (
                                        <option key={opt} value={opt}>
                                            {opt}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="triage-income"
                                    className="block text-xs uppercase tracking-[0.18em] text-gold font-semibold mb-2"
                                >
                                    3. Vínculo de quem paga
                                </label>
                                <select
                                    id="triage-income"
                                    value={incomeProfile}
                                    onChange={(e) => setIncomeProfile(e.target.value)}
                                    className="w-full max-w-full bg-navy-dark border border-white/15 focus:border-gold rounded-sm px-3.5 py-3 text-sm text-white outline-none"
                                >
                                    {INCOME_OPTIONS.map((opt) => (
                                        <option key={opt} value={opt}>
                                            {opt}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label
                                    htmlFor="triage-name"
                                    className="block text-xs uppercase tracking-[0.18em] text-gray-300 mb-2"
                                >
                                    Seu nome (opcional)
                                </label>
                                <input
                                    id="triage-name"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Ex: Maria Oliveira"
                                    className="w-full bg-navy-dark border border-white/15 focus:border-gold rounded-sm px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 outline-none"
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="triage-city"
                                    className="block text-xs uppercase tracking-[0.18em] text-gray-300 mb-2"
                                >
                                    Cidade / Estado (opcional)
                                </label>
                                <input
                                    id="triage-city"
                                    type="text"
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                    placeholder="Ex: Marechal Cândido Rondon / Quatro Pontes"
                                    className="w-full bg-navy-dark border border-white/15 focus:border-gold rounded-sm px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="triage-notes"
                                className="block text-xs uppercase tracking-[0.18em] text-gray-300 mb-2"
                            >
                                Detalhe breve do caso (opcional)
                            </label>
                            <textarea
                                id="triage-notes"
                                rows={2}
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Ex: Há 4 meses sem pagamento, ou preciso fixar para 1 filho em idade escolar..."
                                className="w-full bg-navy-dark border border-white/15 focus:border-gold rounded-sm px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 outline-none resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-4 px-6 bg-green-600 hover:bg-green-700 text-white font-bold text-xs sm:text-sm uppercase tracking-[0.18em] rounded-sm shadow-[0_0_25px_rgba(22,163,74,0.35)] hover:shadow-[0_0_35px_rgba(22,163,74,0.55)] transition-all flex items-center justify-center gap-2.5 cursor-pointer group"
                        >
                            <MessageCircle className="w-5 h-5" />
                            <span>Enviar Resumo e Falar no WhatsApp</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
