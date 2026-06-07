# Site Institucional — eCorban

Site institucional completo para a eCorban, plataforma CRM voltada a correspondentes bancários.

**Desenvolvido para:** apresentar o sistema a potenciais clientes do mercado financeiro, com foco em conversão e demonstração de funcionalidades.

**Demo:** [techferrari.com/ecorban](https://techferrari.com/ecorban)

## Páginas

- `index.html` — Página principal com apresentação, funcionalidades e depoimentos
- `contratar_form.html` — Formulário de contratação
- `termos.html` — Termos de uso e política de privacidade

## Sobre o projeto

Site desenvolvido para apresentar o eCorban ao mercado — plataforma CRM voltada a promotoras de crédito e correspondentes bancários que precisam gerenciar propostas, comissões e equipes de vendas.

Desenvolvido com cuidado de um produto real, a landing page destaca funcionalidades como esteira de propostas, comissionamento, relatórios e controle de usuários, usando SVGs customizados de cada módulo do sistema.

### Seções da página principal

- **Hero** — headline "Uma gestão eficiente para sua Promotora de Crédito" e CTA
- **Diferenciais** — 100% online, multi-acesso com permissões, controle de carteira, acompanhamento de rentabilidade e atendimento especializado
- **Esteira de Propostas** — fluxo completo: vendedor digita, operacional recebe, status sinaliza cada situação (pendência, cancelamento, aprovação), toda a equipe acompanha em tempo real
- **Relatórios** — visualizações de dados do sistema em SVG
- **Depoimentos** — vídeos de 5 clientes reais com imagem de capa personalizada
- **Clientes** — logos de 10 empresas parceiras em versão colorida e monocromática

## Destaques técnicos

- Seção de depoimentos com vídeos de 5 clientes reais (MP4)
- 20+ SVGs de funcionalidades do sistema (dashboards, formulários, esteiras, controle de permissões, configuração de IP, horários de acesso, API)
- Logos de 10 empresas clientes em versão colorida e monocromática (AssGroup, Azul, CentralCred, ConsegCred, Forte, GrupoDN, M3, Orvate, RedeFácil, UCash)
- Responsividade completa: mobile (até 700px), tablet, desktop e widescreen (acima de 1300px)
- Botão fixo de WhatsApp com ícone animado
- Formulário de contato integrado com WhatsApp

## Tecnologias

- HTML5 semântico
- CSS3 (variáveis, flexbox, media queries, animações)
- JavaScript vanilla
- Google Fonts (Poppins)

## Estrutura

```
ecorban-site/
├── index.html
├── contratar_form.html
├── termos.html
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── politicas.css
│   ├── js/main.js
│   ├── images/
│   │   ├── graphics/     → SVGs de funcionalidades do sistema
│   │   ├── icons/        → Ícones e logos de clientes
│   │   ├── logo/         → Logo eCorban
│   │   ├── ui/           → Logos clientes colorido + mono
│   │   ├── capa_video/   → Thumbnails dos vídeos
│   │   └── backgrounds/  → Fundos da página
│   └── videos/           → Depoimentos de clientes (5 vídeos MP4)
└── README.md
```
