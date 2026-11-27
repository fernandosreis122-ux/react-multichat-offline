import { create } from 'zustand'
import type { Conversation } from '../types/conversation'
import type { Message, Sender } from '../types/message'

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

export const useChatStore = create<ChatState>()((set) => ({
  conversations: [],
  activeConversationId: null,
  sender: 'user',

  createConversation: () =>
    set((state) => {
      const conversation: Conversation = {
        id: crypto.randomUUID(),
        messages: [],
      }

      return {
        conversations: [...state.conversations, conversation],
        activeConversationId: conversation.id,
      }
    }),

  selectConversation: (id) =>
    set(() => ({
      activeConversationId: id,
    })),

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
        return {}
      }

      const message: Message = {
        id: crypto.randomUUID(),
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
}))

export const useActiveConversation = () =>
  useChatStore(
    (state) =>
      state.conversations.find((c) => c.id === state.activeConversationId) ??
      null,
  )
