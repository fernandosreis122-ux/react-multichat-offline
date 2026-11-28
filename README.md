# Chat Offline

Aplicação de chat offline com múltiplas conversas. Cada conversa mantém seu próprio histórico, e o usuário pode alternar entre dois remetentes: **usuário** (alinhado à direita) e **robô** (alinhado à esquerda). As conversas são salvas no `localStorage` do navegador e continuam disponíveis após recarregar a página.

## Funcionalidades

- **Múltiplas conversas** — crie, selecione e exclua conversas pela sidebar
- **Histórico persistente** — conversas e mensagens são salvas no `localStorage` usando Zustand; somente `conversations` é persistido
- **Seleção não persistente** — após recarregar a página, selecione uma conversa para continuar; remetente e conversa ativa não são salvos
- **Sidebar responsiva** — painel fixo em telas maiores e menu lateral em dispositivos móveis
- **Dois remetentes** — toggle no input alterna quem envia a próxima mensagem (padrão: usuário)
- **Envio contextual** — o campo de mensagem fica desabilitado até criar ou selecionar uma conversa; mensagens podem ter até 2.000 caracteres
- **Input fixo no rodapé** — card branco permanece visível durante o scroll do histórico
- **Textarea dinâmico** — altura ajusta conforme o conteúdo (mín. 1 linha, máx. ~6 linhas)
- **Atalhos de teclado** — `Enter` envia; `Shift + Enter` insere quebra de linha
- **Estados vazios** — orientações quando ainda não há conversas ou mensagens
- **Auto-scroll** — rola automaticamente para a última mensagem ao enviar
- **Modo robô** — borda roxa no card de input quando o remetente ativo é o robô

## Stack

| Tecnologia | Uso |
|---|---|
| [Vite](https://vite.dev/) | Build e dev server |
| [React 19](https://react.dev/) | UI e estado |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática |
| [Tailwind CSS 4](https://tailwindcss.com/) | Estilização |
| [Zustand](https://zustand.docs.pmnd.rs/) | Estado global e persistência das conversas |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter) | Lint |

## Como executar

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run dev

# Build de produção
npm run build

# Preview do build
npm run preview

# Lint
npm run lint
```

## Uso

1. Crie uma conversa pelo botão **Nova conversa** na sidebar.
2. Selecione uma conversa na lista para abrir seu histórico; conversas podem ser excluídas pela própria lista.
3. Digite uma mensagem no campo na parte inferior. Use o toggle à esquerda para alternar entre **Usuário** e **Robô**.
4. Envie com `Enter` ou pelo botão à direita; use `Shift + Enter` para inserir uma quebra de linha.
5. As mensagens do usuário aparecem alinhadas à direita e as do robô, à esquerda. O histórico é salvo automaticamente no navegador.

## Estrutura do projeto

```
src/
├── types/
│   ├── conversation.ts     # Conversation
│   └── message.ts          # Sender, Message
├── stores/
│   └── chatStore.ts        # Conversas, mensagens e estado do chat
├── components/
│   ├── Chat.tsx            # Layout e menu mobile
│   ├── Sidebar.tsx         # Lista e criação de conversas
│   ├── SidebarItem.tsx     # Seleção e exclusão de conversa
│   ├── MobileMenuButton.tsx # Botão para abrir o menu mobile
│   ├── MessageList.tsx     # Lista, estados vazios e auto-scroll
│   ├── MessageBubble.tsx   # Bolha individual
│   ├── ChatInput.tsx       # Toggle, textarea e envio
│   ├── SenderToggle.tsx    # Alternância usuário/robô
│   └── icons.tsx           # Ícones da interface
├── App.tsx                 # Renderiza <Chat />
└── index.css               # Import do Tailwind
```

### Modelo de dados

```ts
type Sender = 'user' | 'robot'

type Message = {
  id: string
  text: string
  sender: Sender
}

type Conversation = {
  id: string
  messages: Message[]
}
```

## Fora de escopo

- Sincronização entre dispositivos ou armazenamento em backend
- Autenticação e contas de usuário
- Edição ou exclusão de mensagens individuais
- Horários e formatação rica, como Markdown ou anexos

## Documentação

Especificação do produto: [.docs/features/multi-chat/prd.md](.docs/features/multi-chat/prd.md)
