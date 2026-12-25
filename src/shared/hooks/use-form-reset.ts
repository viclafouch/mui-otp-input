import React from 'react'
import { useEventCallback } from '@mui/material/utils'

export function useFormReset(
  elementRef: React.RefObject<HTMLElement | null>,
  onReset: () => void
) {
  const handleReset = useEventCallback(onReset)

  React.useEffect(() => {
    const element = elementRef.current
    const rootNode = element?.getRootNode()
    const handleEvent = (event: Event) => {
      const isOwnForm = event.target === element?.closest('form')

      if (isOwnForm && !event.defaultPrevented) {
        handleReset()
      }
    }
    rootNode?.addEventListener('reset', handleEvent)

    return () => {
      rootNode?.removeEventListener('reset', handleEvent)
    }
  })
}
