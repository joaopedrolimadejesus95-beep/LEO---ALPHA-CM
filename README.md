# LEO Clube Alpha de Campo Mourão

Site institucional e landing page de captação de novos associados do **LEO Clube Alpha de Campo Mourão (PR)** — programa juvenil oficial ligado ao **Lions Clubs International**, ao **Distrito LEO LD-6** e patrocinado pelo **Lions Clube de Campo Mourão**.

- 🌐 **Site em produção:** [leo-alpha-amber.vercel.app](https://leo-alpha-amber.vercel.app/)
- 📸 **Instagram oficial:** [@leo.alpha.cm](https://www.instagram.com/leo.alpha.cm/)
- 📍 **Sede (Lions Clube de Campo Mourão):** Av. João Bento, 1959 — Centro, Campo Mourão - PR, CEP 87300-030 ([ver no Google Maps](https://www.google.com/maps/place/Lions+Clube+de+Campo+Mour%C3%A3o/@-24.0419903,-52.3682556,17z/data=!3m1!4b1!4m6!3m5!1s0x94ed753640d139b9:0xaa8cf3cb555bb15!8m2!3d-24.0419903!4d-52.3682556!16s%2Fg%2F1tgd7prv?hl=pt-BR))

---

## Sobre o projeto

O projeto nasceu para transformar uma página inicial simples em uma vitrine acolhedora, informativa e pensada para **atrair jovens de 12 a 18 anos** em Campo Mourão — ao mesmo tempo em que oferece transparência e segurança para **pais e responsáveis**.

### Principais recursos

- **Hero editorial com galeria interativa (`01 / 04`):** navegação entre 4 fotos reais do clube, legendas dinâmicas e grade de miniaturas responsiva (`2×2` no mobile).
- **Provas reais de impacto local:** destaque para ações concretas realizadas pelo clube, como a arrecadação de **608 kg de alimentos** na Campanha do Meio Ambiente, a campanha contínua *Tampinhas que Fazem o Bem* (**48 kg** entregues ao Centro Transitório da SEMA e **~100 kg** à PAIS – Protetores dos Animais, que cuida de ~300 animais), entregas a **5 entidades** da cidade (*Fazenda Esperança, Casa de Passagem, Santa Casa, Lar Dona Jacira e Lar Dom Bosco*), doação de cadeira de rodas ao Condomínio do Idoso, Feira de Flores na Praça São José e participação em eventos do **Distrito LEO LD-6** (*SEDEL, I RCD e Pé na Estrada*).
- **Pilares L.E.O.:** explicação visual de **Liderança, Experiência e Oportunidade**.
- **Frentes de atuação com modal interativo:** cards de *Ações Sociais*, *Viagens e Eventos* e *Desenvolvimento* que abrem um `<dialog>` nativo acessível com detalhes práticos, habilidades desenvolvidas e exemplos reais.
- **Visão por perfil com abas acessíveis:** alternância via `role="tablist"` entre **Para jovens (12 a 18 anos)** e **Para pais e responsáveis** (patrocínio do Lions Clube local e acompanhamento de Conselheiro LEO).
- **Pré-cadastro rápido (inline e modal):** formulário acessível com validação após interação (`:user-invalid` + `aria-invalid`) que monta automaticamente uma mensagem personalizada pronta para copiar e enviar no Direct do `@leo.alpha.cm`.
- **Experiência mobile revisada:** menu em drawer nativo (`<dialog>`), botões em largura total no celular, botão de fechar fixo ao rolar modais e zero overflow horizontal testado em `360×800` e `390×844`.

---

## Stack utilizada

- **Framework:** Next.js 16 (App Router + Turbopack)
- **Biblioteca UI:** React 19 + TypeScript
- **Estilização:** Tailwind CSS v4 + CSS custom properties (`#800020` vinho e `#e4b83f` dourado)
- **Tipografia:** `Fraunces` e `Plus Jakarta Sans` via `next/font/google`
- **Ícones e Analytics:** `lucide-react` e `@vercel/analytics`
- **Hospedagem:** Vercel

---

## Estrutura de pastas

```text
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── src/
    ├── app/
    │   ├── globals.css          # Tokens de tema, estilos de <dialog>, tabs e validação
    │   ├── icon.svg             # Favicon do clube
    │   ├── layout.tsx           # Fontes (Fraunces + Plus Jakarta Sans), metadata e Analytics
    │   └── page.tsx             # Entrada principal da página
    ├── components/
    │   ├── activity-modal.tsx   # Modal nativo com detalhes das frentes do clube
    │   ├── club-landing.tsx     # Landing page completa (Hero, L.E.O., Atividades, Abas, FAQ e Footer)
    │   ├── interest-form.tsx    # Formulário com geração automática de convite para o Direct
    │   ├── interest-modal.tsx   # Modal de pré-cadastro acionado pelos CTAs
    │   └── mobile-drawer.tsx    # Menu de navegação mobile em <dialog>
    └── data/
        └── club-data.ts         # Conteúdo, ações reais, galerias, benefícios e FAQ
```

---

## Como executar localmente

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Acesse `http://localhost:3000` no navegador.

Para gerar e testar o build de produção:

```bash
npm run build
npm run start
```

---

## Contexto

Desenvolvido por **João Pedro Lima de Jesus**, integrante do **LEO Clube Alpha de Campo Mourão** desde 2023, utilizando tecnologia para retribuir ao clube e fortalecer a captação de novos jovens associados.
