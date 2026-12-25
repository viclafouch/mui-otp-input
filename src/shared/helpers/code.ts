import { sum } from './array'

export function getCompletion(characters: string, length: number) {
  const finalValue = characters.slice(0, length)

  return {
    isCompleted: finalValue.length === length,
    finalValue
  }
}

export function getCharacters(value: string, length: number): string[] {
  return Array.from({ length: Math.max(0, length) }, (_, index) => {
    return value[index] || ''
  })
}

export function mergeCharactersFromIndex(
  characters: readonly string[],
  text: string,
  fromIndex: number
): string[] {
  return characters.map((character, index) => {
    return index < fromIndex ? character : text[index - fromIndex] || ''
  })
}

export function cleanPastedCode(
  text: string,
  separator: React.ReactNode
): string {
  const textWithoutSpaces = text.replaceAll(/\s/gu, '')

  if (separator === undefined) {
    return textWithoutSpaces
  }

  const textWithoutDashes = textWithoutSpaces.replaceAll('-', '')

  return typeof separator === 'string'
    ? textWithoutDashes.replaceAll(separator.trim(), '')
    : textWithoutDashes
}

export function matchIsEndOfGroup(
  groups: readonly number[],
  index: number
): boolean {
  return groups.slice(0, -1).some((_, groupIndex) => {
    return sum(groups.slice(0, groupIndex + 1)) === index + 1
  })
}
