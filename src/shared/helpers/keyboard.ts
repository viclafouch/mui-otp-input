import { KEYBOARD_KEY } from '@shared/constants/event'

type CellPosition = {
  index: number
  length: number
  isRtl: boolean
}

export function getIndexOfNavigationKey(
  key: string,
  { index, length, isRtl }: CellPosition
): number | undefined {
  const step = isRtl ? -1 : 1

  switch (key) {
    case KEYBOARD_KEY.left:
      return index - step
    case KEYBOARD_KEY.right:
      return index + step
    case KEYBOARD_KEY.home:
      return 0
    case KEYBOARD_KEY.end:
      return length - 1
    default:
      return undefined
  }
}

export function matchIsTypedCharacter(event: Event): boolean {
  return event instanceof InputEvent && event.data?.length === 1
}
