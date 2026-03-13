# 💰 FinanceTrack Solutions

<div align="center">

![Angular](https://img.shields.io/badge/Angular-15.2-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Material](https://img.shields.io/badge/Material-15.2-009688?style=for-the-badge&logo=material-design&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-4.5-FF6384?style=for-the-badge&logo=chart.js&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)

**Sistema Completo de Controle Financeiro Pessoal**

[Features](#-funcionalidades) •
[Tecnologias](#-tecnologias) •
[Instalação](#-instalação) •
[Arquitetura](#-arquitetura) •
[Screenshots](#-screenshots) •
[Roadmap](#-roadmap)

</div>

---

## 📖 Sobre o Projeto

**FinanceTrack Solutions** é uma aplicação web moderna e completa desenvolvida com Angular 15 para gerenciamento inteligente de finanças pessoais. O sistema permite controle total de receitas e despesas, com visualização gráfica, relatórios detalhados e uma experiência de usuário profissional e intuitiva.

### 🎯 Objetivos

- Fornecer controle financeiro pessoal eficiente e acessível
- Oferecer visualizações gráficas claras para análise de gastos
- Permitir exportação de relatórios para acompanhamento externo
- Proporcionar experiência responsiva em todos os dispositivos

---

## ✨ Funcionalidades

### 📊 Dashboard Completo

- ✅ **Resumo Financeiro** - Visualização de receitas, despesas e saldo em tempo real
- ✅ **Gráficos Interativos** - Pizza (distribuição por categoria) e Barras (comparação mensal)
- ✅ **Últimas Transações** - Acesso rápido às 5 transações mais recentes
- ✅ **Estatísticas Avançadas** - Percentuais por categoria e análise de tendências
- ✅ **Cards Informativos** - Totalizadores visuais com indicadores de crescimento

### 💳 Gerenciamento de Transações

- ✅ **CRUD Completo** - Criar, ler, atualizar e excluir transações
- ✅ **Validações Robustas** - Formulários com validações customizadas
- ✅ **Filtros Avançados** - Por tipo, período, categoria e busca textual
- ✅ **Paginação** - Listagem com paginação e ordenação
- ✅ **Categorias Coloridas** - 10 categorias pré-definidas com ícones e cores
- ✅ **Modo Edição** - Edição inline com proteção de rota

### 📈 Categorias Inteligentes

**Receitas:**
- 💼 Salário
- 💻 Freelance
- 📈 Investimentos

**Despesas:**
- 🍔 Alimentação
- 🚗 Transporte
- 🏥 Saúde
- 🎬 Lazer
- 🏠 Moradia
- 📚 Educação
- 🛒 Compras

### 📥 Exportação de Dados

- ✅ **Export CSV** - Exportação completa para Excel/planilhas
- ✅ **Export PDF** - Relatórios formatados profissionalmente
- ✅ **Filtro de Período** - Exportar dados de períodos específicos

### 🎨 Interface e Experiência

- ✅ **Design Responsivo** - Funciona perfeitamente em desktop, tablet e mobile
- ✅ **Modo Escuro** - Tema dark mode para conforto visual
- ✅ **Animações Fluidas** - Transições suaves entre páginas
- ✅ **Feedback Visual** - Notificações para todas as ações
- ✅ **Loading States** - Indicadores visuais durante carregamento
- ✅ **Empty States** - Mensagens amigáveis quando não há dados
- ✅ **Diálogos de Confirmação** - Proteção contra ações acidentais

---

## 🏗️ Arquitetura do Projeto

```
src/
├── app/
│   ├── core/                           # Módulos centrais da aplicação
│   │   ├── animations/                 # Animações de rota e componentes
│   │   │   └── route-animations.ts    # Configurações de animações
│   │   ├── constants/                  # Constantes e configurações
│   │   │   └── app.constants.ts       # Mensagens, validações, configs
│   │   ├── guards/                     # Guards de roteamento
│   │   │   └── finance.guard.ts       # Proteção de rotas
│   │   ├── interceptors/               # HTTP Interceptors
│   │   │   └── http-error.interceptor.ts # Tratamento global de erros
│   │   ├── models/                     # Interfaces e tipos TypeScript
│   │   │   ├── category.model.ts      # Modelo de Categoria
│   │   │   ├── transaction.model.ts   # Modelo de Transação
│   │   │   └── dashboard.model.ts     # Modelo de Dashboard
│   │   ├── services/                   # Serviços compartilhados
│   │   │   ├── transaction.service.ts # Operações CRUD de transações
│   │   │   ├── category.service.ts    # Gerenciamento de categorias
│   │   │   ├── dashboard.service.ts   # Cálculos e estatísticas
│   │   │   ├── export.service.ts      # Exportação CSV/PDF
│   │   │   └── theme.service.ts       # Controle de tema dark/light
│   │   ├── utils/                      # Utilitários e helpers
│   │   │   └── currency.pipe.ts       # Pipe customizado para moeda
│   │   └── validators/                 # Validadores customizados
│   │       └── custom-validators.ts   # Validações de formulário
│   │
│   ├── features/                       # Módulos de funcionalidades
│   │   ├── dashboard/                  # Módulo Dashboard
│   │   │   └── dashboard/
│   │   │       ├── dashboard.component.ts
│   │   │       ├── dashboard.component.html
│   │   │       └── dashboard.component.scss
│   │   ├── transactions/               # Módulo de Transações
│   │   │   ├── transaction-list/      # Listagem
│   │   │   │   ├── transaction-list.component.ts
│   │   │   │   ├── transaction-list.component.html
│   │   │   │   └── transaction-list.component.scss
│   │   │   └── transaction-form/      # Formulário (add/edit)
│   │   │       ├── transaction-form.component.ts
│   │   │       ├── transaction-form.component.html
│   │   │       └── transaction-form.component.scss
│   │   └── shared/                     # Componentes compartilhados
│   │       ├── components/
│   │       │   ├── loading-spinner/   # Spinner de carregamento
│   │       │   ├── empty-state/       # Estado vazio
│   │       │   ├── stat-card/         # Card de estatística
│   │       │   ├── confirmation-dialog/# Dialog de confirmação
│   │       │   └── period-filter/     # Filtro de período
│   │       └── directives/
│   │           └── number-only.directive.ts # Diretiva para input numérico
│   │
│   ├── app.component.ts                # Componente raiz
│   ├── app.module.ts                   # Módulo principal
│   └── app-routing.module.ts           # Configuração de rotas
│
├── environments/                        # Configurações por ambiente
│   ├── environment.ts                  # Ambiente de desenvolvimento
│   └── environment.prod.ts             # Ambiente de produção
│
├── assets/                             # Recursos estáticos
└── styles.scss                         # Estilos globais

```

### 🏛️ Princípios Arquiteturais Aplicados

- **Separation of Concerns** - Separação clara entre lógica, apresentação e dados
- **Feature-Based Architecture** - Organização por funcionalidades
- **Smart & Dumb Components** - Componentes inteligentes e de apresentação
- **Service-Oriented** - Lógica de negócio centralizada em serviços
- **DRY (Don't Repeat Yourself)** - Componentes e código reutilizáveis
- **Type Safety** - Uso extensivo de TypeScript para segurança
- **Reactive Programming** - RxJS para programação reativa
- **Single Responsibility** - Cada classe com responsabilidade única

---

## 🛠️ Tecnologias Utilizadas

### Frontend Core

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| **Angular** | 15.2.0 | Framework principal para desenvolvimento SPA |
| **TypeScript** | 4.9.4 | Superset JavaScript com tipagem estática |
| **RxJS** | 7.8.0 | Programação reativa com Observables |
| **Angular Material** | 15.2.9 | Biblioteca de componentes UI baseada em Material Design |
| **Angular CDK** | 15.2.9 | Component Dev Kit para recursos avançados |
| **SCSS** | - | Pré-processador CSS para estilização |

### Gráficos e Visualização

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| **Chart.js** | 4.5.1 | Biblioteca para gráficos interativos |
| **ng2-charts** | 4.1.1 | Wrapper Angular para Chart.js |

### Datas e Formatação

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| **Moment.js** | 2.30.1 | Manipulação e formatação de datas |

### Exportação

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| **jsPDF** | 4.2.0 | Geração de arquivos PDF |
| **jspdf-autotable** | 5.0.7 | Extensão jsPDF para tabelas |
| **PapaParse** | 5.5.3 | Parser/gerador de CSV robusto |

### Backend (Mock)

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| **JSON Server** | 1.0.0-beta.12 | API REST fake para desenvolvimento |

### Ferramentas de Desenvolvimento

- **Angular CLI** - Scaffolding, build e deploy
- **NPM** - Gerenciador de pacotes
- **Concurrently** - Execução paralela de scripts
- **Git** - Controle de versão

---

## 🚀 Instalação e Execução

### Pré-requisitos

Certifique-se de ter instalado:

- **Node.js** (versão 14.x ou superior)
- **NPM** (versão 6.x ou superior)
- **Git** (para clonar o repositório)
- **Angular CLI** (recomendado): `npm install -g @angular/cli`

### Passo a Passo

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/financetrack-solutions.git
cd financetrack-solutions
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute a aplicação**

**Opção 1: Executar Frontend e Backend simultaneamente (Recomendado)**
```bash
npm run dev
```

**Opção 2: Executar separadamente**

Terminal 1 - Backend (JSON Server):
```bash
npm run server
```

Terminal 2 - Frontend (Angular):
```bash
npm start
```

4. **Acesse a aplicação**

- Frontend: `http://localhost:4200`
- API: `http://localhost:7000`

---

## 📝 Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm start` | Inicia o servidor de desenvolvimento Angular (porta 4200) |
| `npm run server` | Inicia o JSON Server na porta 7000 |
| `npm run dev` | Inicia Frontend e Backend simultaneamente |
| `npm run build` | Compila o projeto para produção (pasta dist/) |
| `npm run build --prod` | Build de produção com otimizações |
| `npm test` | Executa os testes unitários com Karma |
| `npm run watch` | Compila em modo watch (desenvolvimento) |
| `ng generate component nome` | Gera novo componente |
| `ng generate service nome` | Gera novo serviço |

---

## 🔧 Configuração

### Variáveis de Ambiente

**Desenvolvimento** (`src/environments/environment.ts`):
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:7000',
  appName: 'FinanceTrack Solutions',
  version: '1.0.0'
};
```

**Produção** (`src/environments/environment.prod.ts`):
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.financetrack.com',
  appName: 'FinanceTrack Solutions',
  version: '1.0.0'
};
```

### Constantes da Aplicação

Configurações centralizadas em `src/app/core/constants/app.constants.ts`:

- **Validações** - Limites de campos, formatos
- **Mensagens** - Sucesso, erro e confirmações
- **Paginação** - Tamanhos de página
- **Notificações** - Durações do Snackbar
- **Gráficos** - Cores e configurações
- **Formatos** - Datas, moedas, etc.

---

## 🎨 Componentes Reutilizáveis

### LoadingSpinnerComponent
Spinner genérico para estados de carregamento.

**Props:**
- `diameter`: Tamanho do spinner
- `color`: Cor (primary, accent, warn)
- `message`: Mensagem opcional
- `fullscreen`: Ocupa tela inteira

### EmptyStateComponent
Estado vazio com ícone e ação.

**Props:**
- `icon`: Ícone a exibir
- `title`: Título da mensagem
- `message`: Texto descritivo
- `actionLabel`: Label do botão de ação
- `actionCallback`: Função ao clicar

### StatCardComponent
Card de estatística com ícone e trend.

**Props:**
- `icon`: Ícone do card
- `label`: Rótulo
- `value`: Valor a exibir
- `valueClass`: Classe de cor (positive, negative, neutral)
- `trend`: Percentual de crescimento
- `type`: Tipo do card (income, expense, balance)

### PeriodFilterComponent
Filtro de período com presets.

**Props:**
- Presets: Hoje, Semana Atual, Mês Atual, Ano Atual, Personalizado
- `periodChange`: EventEmitter com data de início e fim

### ConfirmationDialogComponent
Dialog de confirmação para ações destrutivas.

**Props:**
- `title`: Título do diálogo
- `message`: Mensagem de confirmação
- `confirmText`: Texto do botão de confirmar
- `cancelText`: Texto do botão de cancelar

---

## 🔐 Segurança

### Medidas Implementadas

- ✅ **Sanitização Automática** - Angular protege contra XSS
- ✅ **Validações no Frontend** - Formulários com validações robustas
- ✅ **Guards de Roteamento** - Proteção de rotas sensíveis
- ✅ **HTTP Interceptor** - Tratamento globalizado de erros
- ✅ **Type Safety** - TypeScript para segurança de tipos
- ✅ **Validadores Customizados** - Validações específicas do domínio
- ✅ **Confirmações** - Diálogos para ações destrutivas

### Recomendações para Produção

- [ ] Implementar autenticação JWT
- [ ] Adicionar HTTPS obrigatório
- [ ] Validações no backend
- [ ] Rate limiting na API
- [ ] CORS configurado adequadamente
- [ ] Logs de auditoria
- [ ] Testes de penetração

---

## 🧪 Testes

### Executar Testes

```bash
npm test
```

### Cobertura de Testes

```bash
npm run test -- --code-coverage
```

Os relatórios de cobertura serão gerados em `coverage/`.

---

## 📦 Build para Produção

### Compilar o Projeto

```bash
npm run build --prod
```

### Configurações de Build

- ✅ **AOT Compilation** - Ahead of Time compilation
- ✅ **Tree Shaking** - Remoção de código não utilizado
- ✅ **Minificação** - Compressão de arquivos
- ✅ **Otimização** - Bundle optimization
- ✅ **Source Maps** - Apenas em desenvolvimento
- ✅ **Lazy Loading** - Carregamento sob demanda

### Deploy

Os arquivos compilados estarão em `dist/pfcs/`.

**Opções de deploy:**
- **Vercel** - `vercel --prod`
- **Netlify** - Arraste a pasta dist/
- **Firebase Hosting** - `firebase deploy`
- **GitHub Pages** - `ng deploy --base-href=/repo-name/`

---

## 🚧 Roadmap

### Versão 2.0 (Próximas Features)

- [ ] **Autenticação** - Login com JWT e recuperação de senha
- [ ] **Multi-usuário** - Suporte para múltiplos usuários com isolamento de dados
- [ ] **Metas Financeiras** - Definir e acompanhar metas de economia
- [ ] **Notificações** - Alertas para gastos excessivos e lembretes
- [ ] **Recorrências** - Transações recorrentes automáticas
- [ ] **Orçamento** - Sistema de orçamento mensal por categoria
- [ ] **Anexos** - Upload de comprovantes e notas fiscais
- [ ] **Relatórios Avançados** - Relatórios customizáveis

### Versão 3.0 (Futuro)

- [ ] **Backend Real** - API Node.js + Express + MongoDB
- [ ] **PWA** - Progressive Web App para funcionar offline
- [ ] **Sincronização** - Sync entre dispositivos
- [ ] **Machine Learning** - Previsão de gastos futuros
- [ ] **Compartilhamento** - Compartilhar contas com família
- [ ] **Importação Bancária** - Integração com OFX/CSV bancários
- [ ] **Múltiplas Contas** - Gestão de várias contas bancárias
- [ ] **Múltiplas Moedas** - Suporte internacional
- [ ] **Investimentos** - Tracking de carteira de investimentos
- [ ] **App Mobile** - Versão nativa iOS/Android

---

## 📊 Status do Projeto

🟢 **Em Desenvolvimento Ativo**

- Versão Atual: **1.0.0**
- Última Atualização: **Março de 2026**
- Status: **Funcional e Estável**

---

## 👨‍💻 Autor

**Seu Nome**

- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- LinkedIn: [Seu Nome](https://linkedin.com/in/seu-perfil)
- Email: seu@email.com

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Faça um Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'feat: Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

### Convenção de Commits

Seguimos o padrão [Conventional Commits](https://www.conventionalcommits.org/):

- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Alterações na documentação
- `style`: Formatação, ponto e vírgula, etc.
- `refactor`: Refatoração de código
- `test`: Adição/correção de testes
- `chore`: Tarefas de build, configs, etc.

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 🙏 Agradecimentos

- Comunidade Angular pela documentação excelente
- Angular Material pela biblioteca de componentes profissional
- Chart.js pela facilidade em criar gráficos interativos
- JSON Server por acelerar o desenvolvimento
- Moment.js pela manipulação de datas simplificada
- Todos os contribuidores e usuários do projeto

---

## 📞 Suporte

Encontrou um bug ou tem uma sugestão?

- 🐛 Abra uma [Issue](https://github.com/seu-usuario/financetrack-solutions/issues)
- 💬 Envie um email: seu@email.com
- 💼 LinkedIn: [Seu Perfil](https://linkedin.com/in/seu-perfil)

---

## 📸 Screenshots

### Dashboard
> Captura de tela mostrando o dashboard com gráficos e estatísticas

### Lista de Transações
> Visualização da tabela de transações com filtros e paginação

### Formulário de Transações
> Interface de criação/edição de transações com validações

### Modo Escuro
> Interface da aplicação com tema escuro ativado

---

<div align="center">

**Desenvolvido com ❤️ usando Angular e TypeScript**

⭐ Se este projeto te ajudou, considere dar uma estrela no repositório!

[![GitHub stars](https://img.shields.io/github/stars/seu-usuario/financetrack-solutions?style=social)](https://github.com/seu-usuario/financetrack-solutions/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/seu-usuario/financetrack-solutions?style=social)](https://github.com/seu-usuario/financetrack-solutions/network/members)

</div>
