"use client";

import { useState } from "react";
import { LpHeader } from "./LpHeader";
import { PensaoHero } from "./PensaoHero";
import { SituationsGrid } from "./SituationsGrid";
import { CalculationSection } from "./CalculationSection";
import { MarechalOfficeSection } from "./MarechalOfficeSection";
import { InteractiveTriage } from "./InteractiveTriage";
import { ProcessSteps } from "./ProcessSteps";
import { DocumentsChecklist } from "./DocumentsChecklist";
import { LawyerAuthority } from "./LawyerAuthority";
import { PensaoFaq } from "./PensaoFaq";
import { LpFooter } from "./LpFooter";
import type { SituationItem } from "./data";

export function PensaoLandingClient() {
    const [selectedSituation, setSelectedSituation] =
        useState<SituationItem["id"]>("fixar");

    return (
        <main className="min-h-screen w-full overflow-x-hidden bg-navy text-white selection:bg-gold selection:text-navy">
            <LpHeader />
            <PensaoHero />
            <SituationsGrid onSelectForTriage={setSelectedSituation} />
            <MarechalOfficeSection />
            <CalculationSection />
            <InteractiveTriage
                situation={selectedSituation}
                onSituationChange={setSelectedSituation}
            />
            <ProcessSteps />
            <DocumentsChecklist />
            <LawyerAuthority />
            <PensaoFaq />
            <LpFooter />
        </main>
    );
}
