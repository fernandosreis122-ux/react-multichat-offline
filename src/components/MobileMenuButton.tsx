import type { Ref } from 'react'
import { CloseIcon, HamburgerIcon } from './icons'

type MobileMenuButtonProps = {
  expanded: boolean
  onToggle: () => void
  buttonRef?: Ref<HTMLButtonElement>
}

export default function MobileMenuButton({
  expanded,
  onToggle,
  buttonRef,
}: MobileMenuButtonProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onToggle}
      aria-label={
        expanded ? 'Fechar menu de conversas' : 'Abrir menu de conversas'
      }
      aria-expanded={expanded}
      aria-controls="mobile-conversations-drawer"
      className="relative z-50 rounded-lg p-2 text-stone-700 transition-colors hover:bg-stone-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500 md:hidden"
    >
      {expanded ? <CloseIcon /> : <HamburgerIcon />}
    </button>
  )
}
