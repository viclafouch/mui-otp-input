import React from 'react'

export function useEvent<Args extends unknown[], Result>(
  handler: (...args: Args) => Result
): (...args: Args) => Result {
  const ref = React.useRef<(...args: Args) => Result>(() => {
    throw new Error('Cannot call an event handler while rendering.')
  })

  React.useInsertionEffect(() => {
    ref.current = handler
  })

  return React.useCallback((...args: Args) => {
    return ref.current(...args)
  }, [])
}
