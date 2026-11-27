import type { Conversation } from '../types/conversation'

type SidebarItemProps = {
  conversation: Conversation
  isActive: boolean
  onSelect: () => void
  onDelete: () => void
}

function TrashIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

export default function SidebarItem({
  conversation,
  isActive,
  onSelect,
  onDelete,
}: SidebarItemProps) {
  return (
    <li
      className={`group flex items-center gap-1 rounded-lg px-1 transition-colors ${
        isActive ? 'bg-stone-200' : 'hover:bg-stone-200/60'
      }`}
    >
      <button
        type="button"
        onClick={onSelect}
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
        onClick={onDelete}
        aria-label={`Excluir conversa ${conversation.id}`}
        title="Excluir conversa"
        className="shrink-0 rounded-md p-1.5 text-stone-500 transition-colors hover:bg-red-100 hover:text-red-600 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 md:opacity-0 md:group-hover:opacity-100"
      >
        <TrashIcon />
      </button>
    </li>
  )
}
