import { useCallback, useEffect, useRef, useState } from 'react'
import { useActiveConversation } from '../stores/chatStore'
import type { Message } from '../types/message'
import ChatInput from './ChatInput'
import MessageList from './MessageList'
import MobileMenuButton from './MobileMenuButton'
import Sidebar from './Sidebar'

const EMPTY_MESSAGES: Message[] = []

export default function Chat() {
  const activeConversation = useActiveConversation()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const closeSidebar = useCallback(() => {
    setIsSidebarOpen(false)
    menuButtonRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!isSidebarOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeSidebar()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isSidebarOpen, closeSidebar])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)')
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsSidebarOpen(false)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return (
    <div className="flex h-dvh bg-stone-200">
      <Sidebar open={isSidebarOpen} onClose={closeSidebar} />
      <main className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center p-2 md:hidden">
          <MobileMenuButton
            expanded={isSidebarOpen}
            onToggle={() => setIsSidebarOpen((v) => !v)}
            buttonRef={menuButtonRef}
          />
        </div>
        <div className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col">
          <MessageList
            messages={activeConversation?.messages ?? EMPTY_MESSAGES}
            hasActiveConversation={activeConversation !== null}
            conversationId={activeConversation?.id ?? null}
          />
          <ChatInput />
        </div>
      </main>
    </div>
  )
}
