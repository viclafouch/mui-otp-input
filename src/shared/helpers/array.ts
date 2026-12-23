export function getFilledArray<Item>(
  range: number,
  mapItem: (value: unknown, index: number) => Item
): Item[] {
  return range <= 0 ? [] : Array.from({ length: range }, mapItem)
}

export function updateIndex<Item>(
  array: Item[],
  indexItem: number,
  item: Item
): Item[] {
  return array.map((chipItem, index) => {
    return indexItem === index ? item : chipItem
  })
}

export function joinArrayStrings(array: readonly string[]): string {
  return array.join('')
}

export function append<Item>(array: Item[], item: Item): Item[] {
  return [...array, item]
}

type MergedCharacters = {
  characters: string[]
  restArrayMerged: readonly string[]
}

export function mergeArrayStringFromIndex(
  array: readonly string[],
  arrayToMerge: readonly string[],
  fromIndex: number
): string[] {
  return array.reduce<MergedCharacters>(
    ({ characters, restArrayMerged }, currentValue, index) => {
      if (index < fromIndex) {
        return {
          restArrayMerged,
          characters: append(characters, currentValue)
        }
      }

      const [firstCharacter, ...restArrayWithoutFirstCharacter] =
        restArrayMerged

      return {
        restArrayMerged: restArrayWithoutFirstCharacter,
        characters: append(characters, firstCharacter || '')
      }
    },
    {
      restArrayMerged: arrayToMerge,
      characters: []
    }
  ).characters
}
