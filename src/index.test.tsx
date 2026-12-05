import React from 'react'
import { expect, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MuiOtpInput } from './index'
import * as testUtils from './testUtils'
import '@testing-library/jest-dom/vitest'

describe('components/MuiOtpInput', () => {
  test('should not crash', () => {
    render(<MuiOtpInput />)
  })

  test('should display 4 inputs by default', () => {
    render(<MuiOtpInput />)
    expect(screen.getAllByRole('textbox').length).toBe(4)
  })

  test('should display n inputs according to the length prop', () => {
    render(<MuiOtpInput length={5} />)
    expect(screen.getAllByRole('textbox').length).toBe(5)
  })

  test('should split value into different inputs', () => {
    render(<MuiOtpInput value="abcd" />)
    expect(testUtils.getInputElementByIndex(0).value).toBe('a')
    expect(testUtils.getInputElementByIndex(1).value).toBe('b')
    expect(testUtils.getInputElementByIndex(2).value).toBe('c')
    expect(testUtils.getInputElementByIndex(3).value).toBe('d')
  })

  test('should split value into different inputs or let empty value', () => {
    render(<MuiOtpInput value="ab" />)
    expect(testUtils.getInputElementByIndex(0).value).toBe('a')
    expect(testUtils.getInputElementByIndex(1).value).toBe('b')
    expect(testUtils.getInputElementByIndex(2).value).toBe('')
    expect(testUtils.getInputElementByIndex(3).value).toBe('')
  })

  test('should not focus first input by default', () => {
    render(<MuiOtpInput value="abcd" />)
    expect(testUtils.getInputElementByIndex(0)).not.toHaveFocus()
  })

  test('should focus first input according to the autoFocus prop', () => {
    // eslint-disable-next-line jsx-a11y/no-autofocus -- testing autoFocus behavior
    render(<MuiOtpInput value="abcd" autoFocus />)
    expect(testUtils.getInputElementByIndex(0)).toHaveFocus()
  })

  test('should render grouped inputs with separator without requiring length', () => {
    render(<MuiOtpInput groups={[4, 4]} separator="-" />)
    expect(screen.getAllByRole('textbox').length).toBe(8)
    expect(screen.getAllByText('-').length).toBe(1)
  })

  test('should jump focus across group separator when typing', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    const Controlled = () => {
      const [otpValue, setOtpValue] = React.useState('')

      return (
        <MuiOtpInput
          groups={[2, 2]}
          separator="-"
          value={otpValue}
          onChange={(nextValue) => {
            handleChange(nextValue)
            setOtpValue(nextValue)
          }}
        />
      )
    }

    render(<Controlled />)
    const firstInput = testUtils.getInputElementByIndex(0)
    await user.click(firstInput)
    await user.keyboard('1234')

    expect(handleChange).toHaveBeenLastCalledWith('1234')
    expect(testUtils.getInputElementByIndex(3)).toHaveFocus()
  })

  test('should include separator in value when includeSeparatorInValue is true', () => {
    const handleChange = vi.fn()
    const handleComplete = vi.fn()

    render(
      <MuiOtpInput
        groups={[2, 2]}
        separator="-"
        includeSeparatorInValue
        value="12-3"
        onChange={handleChange}
        onComplete={handleComplete}
      />
    )

    expect(testUtils.getInputElementByIndex(0).value).toBe('1')
    expect(testUtils.getInputElementByIndex(1).value).toBe('2')
    expect(testUtils.getInputElementByIndex(2).value).toBe('3')
    expect(testUtils.getInputElementByIndex(3).value).toBe('')

    fireEvent.change(testUtils.getInputElementByIndex(3), {
      target: { value: '4' }
    })

    expect(handleChange).toHaveBeenCalledWith('12-34')
    expect(handleComplete).toHaveBeenCalledWith('12-34')
  })
})
