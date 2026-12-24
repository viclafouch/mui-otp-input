import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MuiOtpInput } from './index'
import { getInputElementByIndex } from './test/utils'

const DEFAULT_LENGTH = 4

describe('components/MuiOtpInput', () => {
  it('should not crash', () => {
    render(<MuiOtpInput />)

    expect(getInputElementByIndex(0)).toBeInTheDocument()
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

  it('should call onComplete on mount when the initial value is complete', () => {
    const callbackOnComplete = vi.fn(() => {})
    render(<MuiOtpInput value="abcd" onComplete={callbackOnComplete} />)

    expect(callbackOnComplete).toHaveBeenCalledTimes(1)
    expect(callbackOnComplete).toHaveBeenCalledWith('abcd')
  })

  it('should not call onComplete on mount when the initial value is not complete', () => {
    const callbackOnComplete = vi.fn(() => {})
    render(<MuiOtpInput value="abc" onComplete={callbackOnComplete} />)

    expect(callbackOnComplete).not.toHaveBeenCalled()
  })

  it('should call onComplete again when a new length completes the initial value', () => {
    const callbackOnComplete = vi.fn(() => {})
    const { rerender } = render(
      <MuiOtpInput value="abcd" length={6} onComplete={callbackOnComplete} />
    )

    expect(callbackOnComplete).not.toHaveBeenCalled()

    rerender(
      <MuiOtpInput value="abcd" length={3} onComplete={callbackOnComplete} />
    )

    expect(callbackOnComplete).toHaveBeenCalledTimes(1)
    expect(callbackOnComplete).toHaveBeenCalledWith('abc')
  })

  it('should not call onComplete when only the value prop changes', () => {
    const callbackOnComplete = vi.fn(() => {})
    const { rerender } = render(
      <MuiOtpInput value="" onComplete={callbackOnComplete} />
    )

    rerender(<MuiOtpInput value="abcd" onComplete={callbackOnComplete} />)

    expect(callbackOnComplete).not.toHaveBeenCalled()
  })

  it('should call onChange and onComplete with the typed characters', async () => {
    const user = userEvent.setup()
    const callbackOnChange = vi.fn(() => {})
    const callbackOnComplete = vi.fn(() => {})
    render(
      <MuiOtpInput
        value="abc"
        onChange={callbackOnChange}
        onComplete={callbackOnComplete}
      />
    )

    await user.type(getInputElementByIndex(DEFAULT_LENGTH - 1), 'd')

    expect(callbackOnChange).toHaveBeenCalledWith('abcd')
    expect(callbackOnComplete).toHaveBeenCalledWith('abcd')
  })
})
