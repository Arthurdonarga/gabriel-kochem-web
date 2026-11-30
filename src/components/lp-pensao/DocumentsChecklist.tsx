"use client";

import { useState } from "react";
import { CheckCircle2, FolderCheck } from "lucide-react";
import { DOCUMENT_TABS, buildWhatsAppUrl, type DocumentTab } from "./data";

export function DocumentsChecklist() {
    const [activeTab, setActiveTab] = useState<DocumentTab["id"]>("fixar");
    const current = DOCUMENT_TABS.find((t) => t.id === activeTab) ?? DOCUMENT_TABS[0];

    return (
        <section className="py-20 md:py-24 bg-navy-light/30 border-t border-white/5">
            <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
                <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
                    <span className="text-gold uppercase tracking-[0.22em] text-xs sm:text-sm font-semibold block">
                        Organização Prévia
                    </span>
                    <h2 className="text-3xl md:text-4xl font-serif text-white">
                        Documentos que{" "}
                        <span className="text-gold italic">aceleram seu pedido</span>
                    </h2>
                    <p className="text-gray-400 text-sm sm:text-base font-light">
                        Não se preocupe se não tiver todos agora — orientamos você sobre o que é indispensável para iniciar.
                    </p>
                </div>

                {/* Tab buttons */}
                <div className="flex flex-wrap justify-center gap-3 mb-8">
                    {DOCUMENT_TABS.map((tab) => {
                        const isActive = tab.id === activeTab;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-5 py-3 rounded-sm text-xs sm:text-sm uppercase tracking-[0.16em] font-semibold transition-all cursor-pointer border ${
                                    isActive
                                        ? "bg-gold text-navy border-gold shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                                        : "bg-navy border-white/15 text-gray-300 hover:border-gold/40 hover:text-white"
                                }`}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Checklist Box */}
                <div className="bg-navy border border-gold/25 rounded-sm p-7 sm:p-10 shadow-2xl">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                        <FolderCheck className="w-6 h-6 text-gold shrink-0" />
                        <p className="text-white text-base sm:text-lg font-medium">
                            {current.summary}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                        {current.items.map((doc) => (
                            <div
                                key={doc}
                                className="flex items-start gap-3 p-3.5 rounded-sm bg-white/5 border border-white/5"
                            >
                                <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                                <span className="text-sm text-gray-200 leading-relaxed">
                                    {doc}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="text-center sm:text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
                        <span className="text-xs sm:text-sm text-gray-400">
                            Falta algum documento? Nossa equipe verifica alternativas válidas no seu caso.
                        </span>
                        <a
                            href={buildWhatsAppUrl(
                                `Olá, Dr. Gabriel Kochem. Estou separando os documentos para "${current.label}" e gostaria de tirar uma dúvida.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white text-xs font-bold uppercase tracking-[0.16em] rounded-sm transition-colors shrink-0"
                        >
                            Tirar dúvida sobre documentos
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
