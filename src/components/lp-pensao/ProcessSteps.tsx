import { PROCESS_STEPS } from "./data";

export function ProcessSteps() {
    return (
        <section className="py-20 md:py-24 bg-navy relative">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
                    <span className="text-gold uppercase tracking-[0.22em] text-xs sm:text-sm font-semibold block">
                        Método de Atuação
                    </span>
                    <h2 className="text-3xl md:text-5xl font-serif text-white">
                        Como funciona o{" "}
                        <span className="text-gold italic">atendimento na prática</span>
                    </h2>
                    <p className="text-gray-400 text-base sm:text-lg font-light">
                        Fluxo objetivo e transparente para resolver sua demanda com a máxima celeridade processual.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {PROCESS_STEPS.map((step) => (
                        <div
                            key={step.number}
                            className="p-7 rounded-sm bg-navy-light/30 border border-white/10 hover:border-gold/35 transition-all duration-300 flex flex-col justify-between"
                        >
                            <div>
                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-sm bg-gold/10 border border-gold/30 font-serif text-xl text-gold mb-5">
                                    {step.number}
                                </div>
                                <h3 className="text-xl font-serif text-white mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-sm text-gray-300 leading-relaxed font-light">
                                    {step.desc}
                                </p>
                            </div>
                            <div className="w-10 h-0.5 bg-gold/40 mt-6" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
