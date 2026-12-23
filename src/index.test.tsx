import React from 'react'
import { expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MuiOtpInput } from './index'
import { getInputElementByIndex } from './test-utils'

const DEFAULT_LENGTH = 4

describe('components/MuiOtpInput', () => {
  it('should not crash', () => {
    expect(() => {
      return render(<MuiOtpInput />)
    }).not.toThrow()
  })

  it('should display 4 inputs by default', () => {
    render(<MuiOtpInput />)
    expect(screen.getAllByRole('textbox')).toHaveLength(DEFAULT_LENGTH)
  })

  it('should display n inputs according to the length prop', () => {
    const length = DEFAULT_LENGTH + 1
    render(<MuiOtpInput length={length} />)
    expect(screen.getAllByRole('textbox')).toHaveLength(length)
  })

  it('should split value into different inputs', () => {
    render(<MuiOtpInput value="abcd" />)
    expect(getInputElementByIndex(0).value).toBe('a')
    expect(getInputElementByIndex(1).value).toBe('b')
    expect(getInputElementByIndex(2).value).toBe('c')
    expect(getInputElementByIndex(DEFAULT_LENGTH - 1).value).toBe('d')
  })

  it('should split value into different inputs or let empty value', () => {
    render(<MuiOtpInput value="ab" />)
    expect(getInputElementByIndex(0).value).toBe('a')
    expect(getInputElementByIndex(1).value).toBe('b')
    expect(getInputElementByIndex(2).value).toBe('')
    expect(getInputElementByIndex(DEFAULT_LENGTH - 1).value).toBe('')
  })

  it('should not focus first input by default', () => {
    render(<MuiOtpInput value="abcd" />)
    expect(getInputElementByIndex(0)).not.toHaveFocus()
  })

  it('should focus first input according to the autoFocus prop', () => {
    // oxlint-disable-next-line jsx-a11y/no-autofocus -- testing autoFocus behavior
    render(<MuiOtpInput value="abcd" autoFocus />)
    expect(getInputElementByIndex(0)).toHaveFocus()
  })
})
