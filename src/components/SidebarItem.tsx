import { memo } from 'react'
import type { Conversation } from '../types/conversation'
import { TrashIcon } from './icons'

type SidebarItemProps = {
  conversation: Conversation
  isActive: boolean
  onSelect: (id: string) => void
  onDelete: (id: string) => void
}

function SidebarItem({
  conversation,
  isActive,
  onSelect,
  onDelete,
}: SidebarItemProps) {
  return (
    <li
      className={`flex items-center gap-1 rounded-lg px-1 transition-colors ${
        isActive ? 'bg-stone-200' : 'hover:bg-stone-200/60'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(conversation.id)}
        title={conversation.id}
        aria-current={isActive ? 'true' : undefined}
        className={`flex min-w-0 flex-1 items-center rounded-md px-2 py-2 text-left font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500 ${
          isActive
            ? 'font-medium text-stone-900'
            : 'text-stone-600 hover:text-stone-900'
        }`}
      >
        <span className="truncate">{conversation.id}</span>
      </button>
      <button
        type="button"
        onClick={() => onDelete(conversation.id)}
        aria-label={`Excluir conversa ${conversation.id}`}
        title="Excluir conversa"
        className="shrink-0 rounded-md p-1.5 text-stone-400 transition-colors hover:bg-red-100 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
      >
        <TrashIcon />
      </button>
    </li>
  )
}

export default memo(SidebarItem)
