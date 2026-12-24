import { screen } from '@testing-library/react'

export function getInputElementByIndex(index: number) {
  const inputElement = screen.getAllByRole<HTMLInputElement>('textbox')[index]

  if (!inputElement) {
    throw new Error(`No input at index ${index}`)
  }

  return inputElement
}
