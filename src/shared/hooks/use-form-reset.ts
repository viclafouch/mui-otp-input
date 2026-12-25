import React from 'react'
import { useEventCallback } from '@mui/material/utils'

export function useFormReset(
  elementRef: React.RefObject<HTMLElement | null>,
  onReset: () => void
) {
  const handleReset = useEventCallback((event: Event) => {
    const form = elementRef.current?.closest('form')

    if (event.target === form && !event.defaultPrevented) {
      onReset()
    }
  })

  React.useEffect(() => {
    const rootNode = elementRef.current?.getRootNode()
    rootNode?.addEventListener('reset', handleReset)

    return () => {
      rootNode?.removeEventListener('reset', handleReset)
    }
  }, [elementRef, handleReset])
}
