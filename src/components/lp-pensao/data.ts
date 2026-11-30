export const WHATSAPP_NUMBER = "5545988023369";
export const OFFICE_PHONE_DISPLAY = "(45) 98802-3369";
export const OFFICE_EMAIL = "advgabrielkochem@gmail.com";
export const OFFICE_ADDRESS = "Rua 7 de Setembro, 949 - Centro, Marechal Cândido Rondon - PR";
export const OFFICE_REFERENCE = "Esquina do Mercado Cercar • CEP 85960-000";
export const OFFICE_HOURS = "Seg a Sex: 08:30–11:30 e 13:30–18:00";
export const GOOGLE_MAPS_URL =
    "https://maps.google.com/?q=Rua+7+de+Setembro,+949,+Centro,+Marechal+C%C3%A2ndido+Rondon+-+PR";
export const GOOGLE_MAPS_EMBED_URL =
    "https://maps.google.com/maps?q=Rua%207%20de%20Setembro%2C%20949%2C%20Centro%2C%20Marechal%20C%C3%A2ndido%20Rondon%20-%20PR&t=&z=17&ie=UTF8&iwloc=&output=embed";
export const WAZE_URL =
    "https://waze.com/ul?q=Rua+7+de+Setembro,+949,+Centro,+Marechal+C%C3%A2ndido+Rondon+-+PR";
export const OAB_NUMBER = "OAB/PR 130.601";

export const REGION_CITIES = [
    "Marechal Cândido Rondon",
    "Quatro Pontes",
    "Nova Santa Rosa",
    "Mercedes",
    "Pato Bragado",
    "Entre Rios do Oeste",
    "Toledo",
    "Guaíra",
];

export function buildWhatsAppUrl(message: string): string {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface SituationItem {
    id: "fixar" | "cobrar" | "revisar" | "defesa";
    badge: string;
    title: string;
    subtitle: string;
    highlights: string[];
    ctaLabel: string;
    whatsappMessage: string;
}

export const SITUATIONS: SituationItem[] = [
    {
        id: "fixar",
        badge: "Urgência / Liminar",
        title: "Pedir ou Fixar Pensão",
        subtitle:
            "Para mães, pais ou responsáveis em Marechal Cândido Rondon e região que precisam garantir rapidamente o sustento dos filhos ou alimentos gravídicos.",
        highlights: [
            "Pedido de alimentos provisórios já na decisão inicial",
            "Desconto direto em folha ou pagamento via PIX/conta",
            "Inclusão de despesas escolares, saúde e 13º salário",
        ],
        ctaLabel: "Quero fixar a pensão",
        whatsappMessage:
            "Olá, Dr. Gabriel Kochem. Sou de Marechal Cândido Rondon/região e preciso de orientação para pedir/fixar pensão alimentícia.",
    },
    {
        id: "cobrar",
        badge: "Execução de Alimentos",
        title: "Cobrar Pensão Atrasada",
        subtitle:
            "Quando o pagamento está em atraso, parcial ou parou de ser feito. Atuação firme na Comarca de Marechal Cândido Rondon e região.",
        highlights: [
            "Rito da prisão civil (últimas 3 parcelas + vencidas no curso)",
            "Penhora online de contas (Sisbajud), bens e veículos",
            "Protesto de dívida e negativação em órgãos de crédito",
        ],
        ctaLabel: "Cobrar valores em atraso",
        whatsappMessage:
            "Olá, Dr. Gabriel Kochem. Estou com pensão alimentícia em atraso em Marechal Cândido Rondon/região e preciso saber como cobrar.",
    },
    {
        id: "revisar",
        badge: "Revisional de Alimentos",
        title: "Aumentar ou Reduzir Valor",
        subtitle:
            "A pensão precisa acompanhar a realidade. Se os gastos do filho cresceram ou sua renda mudou, avaliamos a revisão com base em provas.",
        highlights: [
            "Majoração quando há aumento de despesas ou melhora de renda",
            "Redução quando há queda comprovada de capacidade financeira",
            "Atendimento presencial no Centro ou online para acordo ou ação",
        ],
        ctaLabel: "Avaliar revisão de valor",
        whatsappMessage:
            "Olá, Dr. Gabriel Kochem. Gostaria de avaliar uma ação revisional de pensão alimentícia.",
    },
    {
        id: "defesa",
        badge: "Exoneração & Defesa",
        title: "Exoneração ou Defesa Técnica",
        subtitle:
            "Defesa equilibrada em pedidos desproporcionais ou encerramento formal da obrigação quando o filho atinge autonomia.",
        highlights: [
            "Pedido formal de exoneração (nunca pare de pagar sem decisão)",
            "Defesa contra valores incompatíveis com sua renda real",
            "Regularização de acordos verbais para evitar cobranças futuras",
        ],
        ctaLabel: "Falar sobre defesa/exoneração",
        whatsappMessage:
            "Olá, Dr. Gabriel Kochem. Preciso de orientação sobre defesa ou exoneração de pensão alimentícia.",
    },
];

export const TRINOMIO_PILLARS = [
    {
        step: "01",
        title: "Necessidade",
        desc: "Levantamento real dos custos de quem recebe: alimentação, moradia, escola, plano de saúde, vestuário e atividades essenciais.",
    },
    {
        step: "02",
        title: "Possibilidade",
        desc: "Análise da renda efetiva e do patrimônio de quem paga — seja assalariado (CLT), servidor, produtor rural, autônomo ou empresário.",
    },
    {
        step: "03",
        title: "Proporcionalidade",
        desc: "Equilíbrio justo para que a obrigação atenda às necessidades do filho sem inviabilizar a subsistência de quem paga.",
    },
];

export const CALCULATION_MYTHS = [
    {
        title: "O mito dos 30% fixos",
        desc: "A lei não define um percentual único. O juiz analisa o caso concreto — podendo fixar percentuais sobre rendimentos líquidos ou sobre o salário mínimo.",
    },
    {
        title: "Autônomos, empresários e produtores",
        desc: "Não ter holerite não impede a cobrança justa. É possível demonstrar a capacidade financeira por movimentações, atividade rural/comercial e padrão de vida.",
    },
    {
        title: "13º salário, férias e horas extras",
        desc: "Quando fixada em percentual sobre a remuneração, a pensão incide também sobre 13º salário, adicional de férias e verbas salariais habituais, salvo acordo distinto.",
    },
    {
        title: "Acordo verbal não protege você",
        desc: "Combinados informais não têm força de título executivo e não garantem segurança. Homologar judicialmente protege quem recebe e quem paga.",
    },
];

export const PROCESS_STEPS = [
    {
        number: "01",
        title: "Atendimento Sigiloso Local ou Online",
        desc: "Você nos chama pelo WhatsApp ou agenda visita presencial no Centro de Marechal Cândido Rondon. Analisamos seu caso com total discrição.",
    },
    {
        number: "02",
        title: "Estratégia Personalizada",
        desc: "Definimos o caminho mais rápido e seguro: tentativa de acordo formal homologável ou ingresso imediato com pedido liminar (alimentos provisórios).",
    },
    {
        number: "03",
        title: "Protocolo Ágil na Comarca",
        desc: "Ação estruturada com provas sólidas para evitar indeferimentos e agilizar a fixação, revisão, defesa ou bloqueio de valores em atraso.",
    },
    {
        number: "04",
        title: "Acompanhamento Próximo e Claro",
        desc: "Você acompanha cada movimentação sem juridiquês, com contato direto com nosso escritório em Marechal Cândido Rondon.",
    },
];

export interface DocumentTab {
    id: "fixar" | "cobrar" | "defesa";
    label: string;
    summary: string;
    items: string[];
}

export const DOCUMENT_TABS: DocumentTab[] = [
    {
        id: "fixar",
        label: "Pedir ou Revisar",
        summary: "Documentos essenciais para fundamentar o valor justo desde o pedido inicial:",
        items: [
            "RG, CPF e comprovante de endereço do responsável",
            "Certidão de nascimento do(s) filho(s) ou exame/prontuário (gravídicos)",
            "Planilha ou comprovantes de despesas (escola, saúde, mercado, aluguel)",
            "Dados do outro genitor (endereço, local de trabalho, CPF se souber)",
            "Comprovantes de renda ou indícios do padrão de vida de quem vai pagar",
            "Sentença ou acordo anterior (exclusivo para pedidos de revisão)",
        ],
    },
    {
        id: "cobrar",
        label: "Cobrar Atrasados",
        summary: "O que reunir para iniciar rapidamente a execução de alimentos:",
        items: [
            "Cópia da sentença ou acordo homologado que fixou a pensão",
            "RG, CPF e comprovante de residência atualizados",
            "Extratos bancários que demonstrem os meses não pagos ou pagos a menor",
            "Dados bancários para recebimento dos valores executados",
            "Informações sobre emprego atual, empresa ou bens do devedor",
        ],
    },
    {
        id: "defesa",
        label: "Defesa ou Exoneração",
        summary: "Provas que dão força técnica para ajustar ou encerrar a obrigação:",
        items: [
            "Decisão judicial ou acordo anterior que estabeleceu o valor",
            "Comprovantes atuais de renda (holerites, IRPF, extratos ou rescisão)",
            "Despesas fixas essenciais e novos dependentes legais, se houver",
            "Comprovantes de pagamentos já realizados (recibos e transferências)",
            "Documentos sobre maioridade/conclusão de estudos (para exoneração)",
        ],
    },
];

export interface FaqItem {
    question: string;
    answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
    {
        question: "Quanto tempo demora para começar a receber a pensão alimentícia?",
        answer:
            "Ao ingressar com a ação, solicitamos os alimentos provisórios em caráter liminar. Em regra, o juiz analisa esse pedido logo nos primeiros despachos, fixando um valor inicial enquanto o processo segue tramitando.",
    },
    {
        question: "E se o pai ou mãe trabalhar sem carteira assinada, for autônomo ou produtor rural?",
        answer:
            "A obrigação não desaparece pela falta de registro em carteira. Nesses casos, a pensão costuma ser fixada com base em percentual do salário mínimo e na análise de indícios da capacidade financeira, como movimentação bancária, atividade comercial/rural e padrão de vida.",
    },
    {
        question: "Com quantos meses de atraso é possível pedir a prisão civil?",
        answer:
            "A partir do primeiro mês em atraso já é possível iniciar a cobrança judicial. O rito da prisão civil abrange até as 3 prestações vencidas antes do ajuizamento, somadas às que vencerem durante o processo. Parcelas mais antigas são cobradas pelo rito de penhora de bens e contas.",
    },
    {
        question: "Acordo feito apenas de boca tem validade na Justiça?",
        answer:
            "Não tem força executiva. Sem homologação judicial, quem recebe não consegue cobrar atrasados via execução nem pedir desconto em folha, e quem paga corre o risco de ter dificuldades para comprovar o que foi combinado. O ideal é sempre formalizar judicialmente.",
    },
    {
        question: "Até que idade a pensão alimentícia é devida?",
        answer:
            "A pensão não termina automaticamente quando o filho completa 18 anos. Caso esteja cursando ensino superior ou técnico, a obrigação costuma se estender até a conclusão dos estudos ou cerca de 24 anos. Em qualquer cenário, o encerramento exige uma ação de exoneração — nunca pare de pagar por conta própria.",
    },
    {
        question: "É possível pedir revisão se o valor ficou defasado ou a renda caiu?",
        answer:
            "Sim. Sempre que houver alteração relevante nas necessidades de quem recebe ou nas possibilidades financeiras de quem paga, cabe ação revisional de alimentos — seja para majorar ou para reduzir o valor com base em provas.",
    },
    {
        question: "O atendimento é presencial em Marechal Cândido Rondon ou também atende cidades vizinhas?",
        answer:
            "Atendemos presencialmente com hora marcada e total privacidade em nosso escritório no Centro de Marechal Cândido Rondon (Rua 7 de Setembro, 949, esquina do Mercado Cercar) e também realizamos atendimento digital ágil para toda a região: Quatro Pontes, Nova Santa Rosa, Mercedes, Pato Bragado, Entre Rios do Oeste, Toledo e Guaíra.",
    },
];
