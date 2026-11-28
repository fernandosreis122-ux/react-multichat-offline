import { useCallback, useEffect, useRef } from 'react'
import { useChatStore } from '../stores/chatStore'
import { PlusIcon } from './icons'
import SidebarItem from './SidebarItem'

type SidebarProps = {
  open: boolean
  onClose: () => void
}

function SidebarContent({ onClose }: { onClose: () => void }) {
  const conversations = useChatStore((state) => state.conversations)
  const activeConversationId = useChatStore(
    (state) => state.activeConversationId,
  )
  const createConversation = useChatStore((state) => state.createConversation)
  const selectConversation = useChatStore((state) => state.selectConversation)
  const deleteConversation = useChatStore((state) => state.deleteConversation)

  const handleSelect = useCallback(
    (id: string) => {
      selectConversation(id)
      onClose()
    },
    [selectConversation, onClose],
  )

  const handleDelete = useCallback(
    (id: string) => {
      deleteConversation(id)
    },
    [deleteConversation],
  )

  return (
    <>
      <div className="border-b border-stone-300 p-3">
        <button
          type="button"
          onClick={() => {
            createConversation()
            onClose()
          }}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-stone-800 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-stone-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500"
        >
          <PlusIcon />
          Nova conversa
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        <ul className="flex flex-col gap-1">
          {conversations.map((conversation) => (
            <SidebarItem
              key={conversation.id}
              conversation={conversation}
              isActive={conversation.id === activeConversationId}
              onSelect={handleSelect}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      </div>
    </>
  )
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) panelRef.current?.focus()
  }, [open])

  return (
    <>
      <aside className="hidden h-dvh w-72 shrink-0 flex-col border-r border-stone-300 bg-stone-100 md:flex">
        <SidebarContent onClose={onClose} />
      </aside>

      <div
        className={`fixed inset-0 z-40 md:hidden ${
          open ? '' : 'pointer-events-none'
        }`}
        inert={!open}
      >
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={onClose}
          aria-hidden="true"
        />
        <div
          ref={panelRef}
          id="mobile-conversations-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Conversas"
          tabIndex={-1}
          className={`absolute inset-y-0 left-0 flex w-72 flex-col border-r border-stone-300 bg-stone-100 pt-14 shadow-xl transition-transform duration-200 ease-out focus:outline-none ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <SidebarContent onClose={onClose} />
        </div>
      </div>
    </>
  )
}
