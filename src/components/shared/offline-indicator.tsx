'use client'

import { useSyncExternalStore } from 'react'
import { useTranslations } from 'next-intl'
import { WifiOff } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

function subscribe(onChange: () => void) {
  window.addEventListener('online', onChange)
  window.addEventListener('offline', onChange)

  return () => {
    window.removeEventListener('online', onChange)
    window.removeEventListener('offline', onChange)
  }
}

export function OfflineIndicator() {
  const t = useTranslations('offline')
  const online = useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true
  )

  if (online) return null

  return (
    <Badge
      variant="outline"
      className="fixed bottom-20 left-4 lg:bottom-4 z-40 gap-1 bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900 dark:text-yellow-100"
    >
      <WifiOff className="h-3 w-3" />
      {t('offline')}
    </Badge>
  )
}
