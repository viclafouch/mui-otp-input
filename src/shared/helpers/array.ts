export function updateIndex<Item>(
  array: readonly Item[],
  indexItem: number,
  item: Item
): Item[] {
  return array.map((currentItem, index) => {
    return indexItem === index ? item : currentItem
  })
}

export function sum(numbers: readonly number[]): number {
  return numbers.reduce((total, number) => {
    return total + number
  }, 0)
}
