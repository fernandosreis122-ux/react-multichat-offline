import type { Sender } from '../types/message'
import { RobotIcon, UserIcon } from './icons'

type SenderToggleProps = {
  sender: Sender
  onToggle: () => void
  disabled?: boolean
}

export default function SenderToggle({
  sender,
  onToggle,
  disabled = false,
}: SenderToggleProps) {
  const isUser = sender === 'user'

  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={disabled}
      className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-2 transition-colors disabled:cursor-not-allowed ${isUser
          ? 'text-stone-700 hover:bg-stone-100'
          : 'text-purple-700 hover:bg-purple-50'
        }`}
      aria-label="Enviar como robô"
      aria-pressed={!isUser}
    >
      {isUser ? <UserIcon /> : <RobotIcon />}
    </button>
  )
}
