import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Conversation } from '../types/conversation'
import type { Message, Sender } from '../types/message'

function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}

type ChatState = {
  conversations: Conversation[]
  activeConversationId: string | null
  sender: Sender
  createConversation: () => void
  selectConversation: (id: string) => void
  deleteConversation: (id: string) => void
  addMessage: (text: string) => void
  toggleSender: () => void
}

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      conversations: [],
      activeConversationId: null,
      sender: 'user',

      createConversation: () =>
        set((state) => {
          const conversation: Conversation = {
            id: createId(),
            messages: [],
          }

          return {
            conversations: [...state.conversations, conversation],
            activeConversationId: conversation.id,
          }
        }),

      selectConversation: (id) =>
        set((state) => {
          const exists = state.conversations.some(
            (conversation) => conversation.id === id,
          )

          if (!exists) {
            return state
          }

          return { activeConversationId: id }
        }),

      deleteConversation: (id) =>
        set((state) => ({
          conversations: state.conversations.filter(
            (conversation) => conversation.id !== id,
          ),
          activeConversationId:
            state.activeConversationId === id ? null : state.activeConversationId,
        })),

      addMessage: (text) =>
        set((state) => {
          const activeId = state.activeConversationId

          if (text.trim() === '' || activeId === null) {
            return state
          }

          const message: Message = {
            id: createId(),
            text,
            sender: state.sender,
          }

          return {
            conversations: state.conversations.map((conversation) =>
              conversation.id === activeId
                ? {
                    ...conversation,
                    messages: [...conversation.messages, message],
                  }
                : conversation,
            ),
          }
        }),

      toggleSender: () =>
        set((state) => ({
          sender: state.sender === 'user' ? 'robot' : 'user',
        })),
    }),
    {
      name: 'chat-store',
      partialize: (state) => ({ conversations: state.conversations }),
    },
  ),
)

export const useActiveConversation = () =>
  useChatStore(
    (state) =>
      state.conversations.find((c) => c.id === state.activeConversationId) ??
      null,
  )
