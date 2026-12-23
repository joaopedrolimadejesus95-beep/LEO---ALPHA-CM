export const CLUB_INSTAGRAM_URL = "https://www.instagram.com/leo.alpha.cm/"

export const CLUB_LOGO_URL =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_6i7kx96i7kx96i7k-cbeNWEmWHgs6YcSkONYVU5TDjQfLbX.jpg"

export const CLUB_ADDRESS = {
  placeName: "Sede do Lions Clube de Campo Mourão",
  street: "Av. João Bento, 1959 — Centro",
  cityStateZip: "Campo Mourão - PR · CEP 87300-030",
  mapsUrl:
    "https://www.google.com/maps/place/Lions+Clube+de+Campo+Mour%C3%A3o/@-24.0419903,-52.3682556,17z/data=!3m1!4b1!4m6!3m5!1s0x94ed753640d139b9:0xaa8cf3cb555bb15!8m2!3d-24.0419903!4d-52.3682556!16s%2Fg%2F1tgd7prv?hl=pt-BR",
}

export interface GallerySlide {
  id: string
  indexLabel: string
  image: string
  alt: string
  tag: string
  shortLabel: string
  caption: string
  location: string
}

export const HERO_GALLERY: GallerySlide[] = [
  {
    id: "encontro",
    indexLabel: "01 / 04",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lNz1C1XvFzu9kOOfMxYgqShTBuezPG.png",
    alt: "Jovens e integrantes do LEO Clube reunidos em um encontro ao ar livre.",
    tag: "Integração & Distrito LD-6",
    shortLabel: "Turma & LD-6",
    caption: "Encontros, reuniões na sede do Lions e amizades que duram anos.",
    location: "Campo Mourão · LD-6",
  },
  {
    id: "acoes",
    indexLabel: "02 / 04",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Captura%20de%20tela%202026-11-11%20214700-7x6xAAhE6uPRA3Bud6NDkW0vZdtPgE.png",
    alt: "Jovem participa de uma atividade comunitária com uma criança ao ar livre.",
    tag: "Ações Sociais Reais",
    shortLabel: "Ações Sociais",
    caption:
      "Apoio a entidades como Santa Casa, Lar Dona Jacira, Lar Dom Bosco e Fazenda Esperança.",
    location: "Comunidade Mourãoense",
  },
  {
    id: "eventos",
    indexLabel: "03 / 04",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-zMqe11412Rl1yKqUFSbI71iQFva4z9.png",
    alt: "Jovens reunidos em um evento temático do clube, usando fantasias e roupas coloridas.",
    tag: "Eventos & Capacitação",
    shortLabel: "Eventos",
    caption:
      "SEDEL, I RCD, gincanas e intercâmbios com clubes de todo o Distrito LEO LD-6.",
    location: "Distrito LEO LD-6",
  },
  {
    id: "ambiente",
    indexLabel: "04 / 04",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-8DzIlYWGEP0BjzUoutuquqfublWQO5.png",
    alt: "Integrantes do clube plantam uma árvore em uma ação ao ar livre.",
    tag: "Meio Ambiente & Impacto",
    shortLabel: "Meio Ambiente",
    caption:
      "Campanhas com troca de mudas frutíferas que já somaram 608 kg de alimentos arrecadados.",
    location: "Ação Ambiental · CM",
  },
]

export interface ImpactHighlight {
  value: string
  label: string
  detail: string
}

export const REAL_IMPACT_HIGHLIGHTS: ImpactHighlight[] = [
  {
    value: "608 kg",
    label: "de alimentos em 1 campanha",
    detail:
      "Arrecadados em 3 mercados de Campo Mourão na Campanha do Meio Ambiente (mudas por 1 kg de alimento).",
  },
  {
    value: "~148 kg",
    label: "de tampinhas em ação contínua",
    detail:
      "Campanha contínua Tampinhas que Fazem o Bem: entregas para o Centro Transitório (SEMA) e para a PAIS (que acolhe ~300 animais).",
  },
  {
    value: "5 entidades",
    label: "atendidas na cidade",
    detail:
      "Doações destinadas à Fazenda Esperança, Casa de Passagem, Santa Casa, Lar Dona Jacira e Lar Dom Bosco.",
  },
  {
    value: "LD-6",
    label: "Distrito LEO & Lions",
    detail:
      "Conectado ao Distrito LEO LD-6 e patrocinado pelo Lions Clube de Campo Mourão, com eventos como SEDEL e RCD.",
  },
]

export interface LeoPillar {
  letter: string
  word: string
  subtitle: string
  description: string
}

export const LEO_PILLARS: LeoPillar[] = [
  {
    letter: "L",
    word: "Liderança",
    subtitle: "Protagonismo jovem",
    description:
      "Você aprende a organizar reuniões, liderar comissões, falar em público e conduzir projetos reais desde os 12 anos.",
  },
  {
    letter: "E",
    word: "Experiência",
    subtitle: "Aprender na prática",
    description:
      "Da logística em supermercados e praças à entrega em entidades locais: você planeja e executa ações do início ao fim.",
  },
  {
    letter: "O",
    word: "Oportunidade",
    subtitle: "Rede no Distrito LD-6",
    description:
      "Faça amizades fora da escola, participe de capacitações como o SEDEL e a RCD e construa um currículo de impacto social.",
  },
]

export interface ActivityDetail {
  number: string
  id: string
  category: "comunidade" | "integracao" | "lideranca"
  categoryLabel: string
  title: string
  shortDescription: string
  image: string
  alt: string
  objectPosition: string
  highlights: string[]
  whatYouLearn: string[]
  exampleActions: string[]
  callToActionText: string
}

export const ACTIVITIES: ActivityDetail[] = [
  {
    number: "01",
    id: "acoes-sociais",
    category: "comunidade",
    categoryLabel: "Impacto em Campo Mourão",
    title: "Ações Sociais",
    shortDescription:
      "Campanhas em mercados e praças, doações a entidades locais e iniciativas solidárias junto ao Lions Clube de Campo Mourão.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Captura%20de%20tela%202026-11-11%20214700-7x6xAAhE6uPRA3Bud6NDkW0vZdtPgE.png",
    alt: "Jovem participa de uma atividade comunitária com uma criança ao ar livre.",
    objectPosition: "center 43%",
    highlights: [
      "Entrega de cadeira de rodas ao Condomínio do Idoso em parceria com o Lions Clube e Projeto Aurora (UNESPAR)",
      "Campanha contínua Tampinhas que Fazem o Bem: entregas de 48 kg (Centro Transitório/SEMA) e ~100 kg (PAIS – Protetores dos Animais) revertidas em ração, castração e cuidados",
      "Campanha contínua de lacres para cadeiras de rodas e apoio direto a entidades como Fazenda Esperança, Santa Casa, Casa de Passagem, Lar Dona Jacira e Lar Dom Bosco",
    ],
    whatYouLearn: [
      "Mobilização comunitária e empatia",
      "Organização e logística de campanhas",
      "Trabalho em equipe com propósito real",
    ],
    exampleActions: [
      "Tampinhas que Fazem o Bem (Contínua)",
      "Feira de Flores na Praça São José",
      "Campanha de Lacres Solidários",
      "20ª Feijoada Solidária com o Lions",
    ],
    callToActionText: "Quero participar da próxima ação social",
  },
  {
    number: "02",
    id: "viagens-eventos",
    category: "integracao",
    categoryLabel: "Distrito LEO LD-6",
    title: "Viagens e Eventos",
    shortDescription:
      "Integração com jovens de todo o Distrito LEO LD-6 em capacitações, encontros regionais, gincanas e visitas do Gabinete.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-zMqe11412Rl1yKqUFSbI71iQFva4z9.png",
    alt: "Jovens reunidos em um evento temático do clube, usando fantasias e roupas coloridas.",
    objectPosition: "center 39%",
    highlights: [
      "Participação no SEDEL e na I RCD reunindo companheiros de todo o Distrito LEO LD-6 em Campo Mourão",
      "Visitas de alinhamento como o Pé na Estrada do Gabinete Executivo na sede do Lions Clube",
      "Gincanas, eventos temáticos e troca de experiências com clubes da região",
    ],
    whatYouLearn: [
      "Networking jovem em nível distrital",
      "Comunicação e convivência em grupo",
      "Representação de Campo Mourão em eventos",
    ],
    exampleActions: [
      "SEDEL e I RCD (Distrito LD-6)",
      "Pé na Estrada do Distrito LEO",
      "Gincanas e encontros regionais",
    ],
    callToActionText: "Quero conhecer os próximos eventos",
  },
  {
    number: "03",
    id: "desenvolvimento",
    category: "lideranca",
    categoryLabel: "Meio Ambiente & Liderança",
    title: "Desenvolvimento",
    shortDescription:
      "Campanhas ambientais com resultado concreto, liderança jovem na diretoria e formação prática em comunicação.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-8DzIlYWGEP0BjzUoutuquqfublWQO5.png",
    alt: "Integrantes do clube plantam uma árvore em uma ação ao ar livre.",
    objectPosition: "center center",
    highlights: [
      "Campanha do Meio Ambiente: troca de mudas frutíferas por 1 kg de alimento que arrecadou 608 kg em 3 mercados",
      "Reciclagem contínua com impacto: união com LEO Sênior, Leoezinhos, Lions Clube e Escola Educare na campanha Tampinhas que Fazem o Bem (~148 kg em entregas para SEMA e PAIS)",
      "Cargos e comissões reais conduzidos pelos próprios jovens, com mentoria do Conselheiro LEO (C.LEO) e voluntariado certificado",
    ],
    whatYouLearn: [
      "Oratória e segurança para se expressar",
      "Gestão de projetos sociais e ambientais",
      "Cidadania ativa e protagonismo",
    ],
    exampleActions: [
      "Mudas frutíferas por 1 kg de alimento",
      "Oficinas e capacitações de liderança",
      "Atuação em comissões do clube",
    ],
    callToActionText: "Quero desenvolver minhas habilidades",
  },
]

export interface AudienceBenefit {
  title: string
  description: string
}

export const TEEN_BENEFITS: AudienceBenefit[] = [
  {
    title: "Amizades de verdade fora da rotina",
    description:
      "Conheça gente da sua idade (12 a 18 anos) de várias escolas de Campo Mourão que também quer fazer algo diferente nos fins de semana.",
  },
  {
    title: "Protagonismo sem precisar ter experiência",
    description:
      "Você não precisa chegar sabendo falar em público ou liderar. Aqui a gente aprende fazendo — desde montar uma campanha até apresentar resultados.",
  },
  {
    title: "Eventos do Distrito LEO LD-6",
    description:
      "Participe de encontros como o SEDEL, a RCD e ações integradas com outros clubes, criando histórias reais e experiência de voluntariado.",
  },
  {
    title: "Projetos que mudam Campo Mourão de verdade",
    description:
      "De 608 kg de alimentos em campanha ambiental a entregas contínuas de tampinhas (~148 kg somados entre SEMA e PAIS) para animais resgatados, você vê o resultado concreto do seu esforço.",
  },
]

export const PARENT_BENEFITS: AudienceBenefit[] = [
  {
    title: "Patrocinado pelo Lions Clube de Campo Mourão",
    description:
      "O LEO Clube Alpha pertence ao Distrito LEO LD-6 do Lions Clubs International e conta com acompanhamento de Conselheiro LEO (C.LEO) na sede do Lions (Av. João Bento, 1959 — Centro).",
  },
  {
    title: "Transparência total em cada atividade",
    description:
      "Antes de qualquer ação em mercados, praças ou encontros do distrito, jovens e responsáveis recebem horários, local e programação completa.",
  },
  {
    title: "Ambiente saudável e longe do ócio nas telas",
    description:
      "O adolescente convive com outros jovens engajados, pratica solidariedade na própria cidade e desenvolve senso de responsabilidade.",
  },
  {
    title: "Formação para a vida pessoal e acadêmica",
    description:
      "Oratória, organização de eventos, empatia e trabalho em equipe que fazem diferença na escola, nos estudos e no futuro profissional.",
  },
]

export const JOIN_STEPS = [
  {
    number: "01",
    title: "Manifeste seu interesse",
    description:
      "Preencha o formulário rápido aqui ao lado ou mande um oi para @leo.alpha.cm no Instagram.",
  },
  {
    number: "02",
    title: "Visite uma reunião ou ação",
    description:
      "Você conhece a turma na sede do Lions Clube (Av. João Bento, 1959 — Centro) ou em uma campanha aberta, sem compromisso.",
  },
  {
    number: "03",
    title: "Curtiu a energia? Torne-se membro",
    description:
      "Se fizer sentido para você e seus responsáveis, explicamos os próximos passos com o Conselheiro LEO.",
  },
]

export interface FaqEntry {
  question: string
  answer: string
  defaultOpen?: boolean
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: "Qual é a idade para participar do LEO Clube Alpha?",
    answer:
      "O programa Alpha do movimento LEO é voltado para adolescentes e jovens de 12 a 18 anos. Se você está nessa faixa etária em Campo Mourão ou região, já pode conhecer o clube.",
    defaultOpen: true,
  },
  {
    question: "Preciso conhecer alguém do clube ou ter experiência com voluntariado?",
    answer:
      "Não! A maioria dos associados entra sem conhecer ninguém antes e sem experiência prévia. Nossa equipe recebe os visitantes e integra você logo nos primeiros encontros.",
  },
  {
    question: "Como funciona a segurança e a supervisão para menores de idade?",
    answer:
      "O LEO Clube Alpha de Campo Mourão atua sob orientação do Lions Clube de Campo Mourão (Distrito LD-6), com sede na Av. João Bento, 1959 — Centro, e acompanha suas atividades com Conselheiro LEO (C.LEO). Antes de qualquer ação ou evento, os responsáveis têm acesso direto aos detalhes de local, horários e programação.",
  },
  {
    question: "Tem algum custo para participar?",
    answer:
      "Para conhecer uma reunião ou participar como visitante não há compromisso. Eventuais contribuições de clube ou custos de eventos específicos (como viagens distritais) são sempre conversados com transparência com o jovem e os responsáveis antes da decisão.",
  },
  {
    question: "As atividades atrapalham os estudos ou a escola?",
    answer:
      "De jeito nenhum. As reuniões e ações comunitárias (como campanhas em mercados ou feiras solidárias) são planejadas respeitando a rotina escolar, geralmente em horários compatíveis e fins de semana.",
  },
]
