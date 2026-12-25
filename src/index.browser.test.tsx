import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { page, userEvent } from 'vitest/browser'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { MuiOtpInput, type MuiOtpInputProps, otpInputClasses } from './index'

type ControlledOtpInputProps = MuiOtpInputProps

const ControlledOtpInput = ({
  value: initialValue = '',
  onChange,
  ...restProps
}: ControlledOtpInputProps) => {
  const [value, setValue] = React.useState(initialValue)

  return (
    <>
      <MuiOtpInput
        {...restProps}
        value={value}
        onChange={(newValue) => {
          setValue(newValue)
          onChange?.(newValue)
        }}
      />
      <input aria-label="Clipboard source" />
    </>
  )
}

const THIRD = 3
const FOURTH = 4

function getCell(position: number) {
  return page.getByRole('textbox', {
    name: new RegExp(`^Character ${position} of`, 'u')
  })
}

function getCells() {
  return page.getByRole('textbox', { name: /^Character/u })
}

function getCode() {
  return getCells()
    .elements()
    .map((element) => {
      return element instanceof HTMLInputElement ? element.value : ''
    })
    .join('|')
}

function placeCaretAtEnd(position: number) {
  const element = getCell(position).element()

  if (element instanceof HTMLInputElement) {
    element.setSelectionRange(element.value.length, element.value.length)
  }
}

async function pasteInCell(position: number, text: string) {
  const source = page.getByLabelText('Clipboard source')
  await source.fill(text)
  await userEvent.dblClick(source)
  await userEvent.keyboard('{ControlOrMeta>}a{/ControlOrMeta}')
  await userEvent.copy()
  await getCell(position).click()
  await userEvent.paste()
}

const ActionForm = () => {
  const [message, action] = React.useActionState(() => {
    return 'Sent'
  }, 'Draft')

  return (
    <form action={action}>
      <MuiOtpInput
        ref={(element: HTMLElement | null) => {
          element?.setAttribute('data-message', message)
        }}
      />
      <button type="submit">Send</button>
      <output>{message}</output>
    </form>
  )
}

describe('components/MuiOtpInput', () => {
  it('should display 4 inputs by default', async () => {
    await render(<MuiOtpInput />)

    expect(getCode()).toBe('|||')
  })

  it('should split the value between the inputs', async () => {
    await render(<MuiOtpInput value="ab" length={3} />)

    expect(getCode()).toBe('a|b|')
  })

  it('should focus the first input with autoFocus', async () => {
    const props: MuiOtpInputProps = { value: 'abcd', autoFocus: true }
    await render(<MuiOtpInput {...props} />)

    await expect.element(getCell(1)).toHaveFocus()
  })

  it('should call onComplete on mount when the initial value is complete', async () => {
    const handleComplete = vi.fn(() => {})
    await render(<MuiOtpInput value="abcd" onComplete={handleComplete} />)

    expect(handleComplete).toHaveBeenCalledTimes(1)
    expect(handleComplete).toHaveBeenCalledWith('abcd')
  })

  it('should call onComplete again when a new length completes the initial value', async () => {
    const handleComplete = vi.fn(() => {})
    const { rerender } = await render(
      <MuiOtpInput value="abcd" length={6} onComplete={handleComplete} />
    )

    expect(handleComplete).not.toHaveBeenCalled()

    await rerender(
      <MuiOtpInput value="abcd" length={3} onComplete={handleComplete} />
    )

    expect(handleComplete).toHaveBeenCalledTimes(1)
    expect(handleComplete).toHaveBeenCalledWith('abc')
  })

  it('should not call onComplete with an initial value that the user erased', async () => {
    const handleComplete = vi.fn(() => {})
    const { rerender } = await render(
      <MuiOtpInput defaultValue="12" length={3} onComplete={handleComplete} />
    )
    await getCell(2).click()
    await userEvent.keyboard('{Backspace}')
    await rerender(
      <MuiOtpInput defaultValue="12" length={2} onComplete={handleComplete} />
    )

    expect(getCode()).toBe('1|')
    expect(handleComplete).not.toHaveBeenCalled()
  })

  it('should not call onComplete when only the value prop changes', async () => {
    const handleComplete = vi.fn(() => {})
    const { rerender } = await render(
      <MuiOtpInput value="" onComplete={handleComplete} />
    )
    await rerender(<MuiOtpInput value="abcd" onComplete={handleComplete} />)

    expect(handleComplete).not.toHaveBeenCalled()
  })

  it('should move to the next input at each typed character, then complete', async () => {
    const handleComplete = vi.fn(() => {})
    await render(<ControlledOtpInput onComplete={handleComplete} />)
    await getCell(1).click()
    await userEvent.keyboard('1234')

    expect(getCode()).toBe('1|2|3|4')
    await expect.element(getCell(FOURTH)).toHaveFocus()
    expect(handleComplete).toHaveBeenCalledTimes(1)
    expect(handleComplete).toHaveBeenCalledWith('1234')
  })

  it('should ignore a character typed once the code is complete', async () => {
    const handleComplete = vi.fn(() => {})
    await render(<ControlledOtpInput onComplete={handleComplete} />)
    await getCell(1).click()
    await userEvent.keyboard('12345')

    expect(getCode()).toBe('1|2|3|4')
    expect(handleComplete).not.toHaveBeenCalledWith('1235')
  })

  it('should follow the direction of the theme with the arrows', async () => {
    await render(
      <ThemeProvider theme={createTheme({ direction: 'rtl' })}>
        <ControlledOtpInput value="1234" />
      </ThemeProvider>
    )
    await getCell(1).click()
    await userEvent.keyboard('{ArrowLeft}')

    await expect.element(getCell(2)).toHaveFocus()
  })

  it('should refuse the characters that validateChar refuses, typed or pasted', async () => {
    await render(
      <ControlledOtpInput
        validateChar={(character) => {
          return /\d/u.test(character)
        }}
      />
    )
    await getCell(1).click()
    await userEvent.keyboard('a1')

    expect(getCode()).toBe('1|||')

    await pasteInCell(2, 'b23')

    expect(getCode()).toBe('1|2|3|')
  })

  it('should keep a character when a refused one is typed over it', async () => {
    const handleChange = vi.fn(() => {})
    await render(
      <ControlledOtpInput
        value="1234"
        onChange={handleChange}
        validateChar={(character) => {
          return /\d/u.test(character)
        }}
      />
    )
    await getCell(1).click()
    await userEvent.keyboard('a')

    expect(getCode()).toBe('1|2|3|4')
    expect(handleChange).not.toHaveBeenCalled()

    await userEvent.keyboard('9')

    expect(getCode()).toBe('9|2|3|4')
  })

  it('should paste every accepted character of a longer text', async () => {
    await render(
      <ControlledOtpInput
        length={6}
        validateChar={(character) => {
          return /\d/u.test(character)
        }}
      />
    )
    await pasteInCell(1, 'Code: 123-456')

    expect(getCode()).toBe('1|2|3|4|5|6')
  })

  it('should validate a character at the index where it is displayed', async () => {
    await render(
      <ControlledOtpInput
        validateChar={(character, index) => {
          return /^(?:0[a-z]|[123]\d)$/u.test(`${index}${character}`)
        }}
      />
    )
    await getCell(THIRD).click()
    await userEvent.keyboard('5')

    expect(getCode()).toBe('|||')

    await pasteInCell(1, '12a34')

    expect(getCode()).toBe('a|3|4|')
  })

  it('should keep the code when a character is typed beside the first one', async () => {
    await render(<ControlledOtpInput value="1234" />)
    await getCell(1).click()
    placeCaretAtEnd(1)
    await userEvent.keyboard('9')

    expect(getCode()).toBe('1|2|3|4')
  })

  it('should fill the second input when a character is typed beside the first one', async () => {
    await render(<ControlledOtpInput />)
    await getCell(1).click()
    await userEvent.keyboard('1')
    await getCell(1).click()
    placeCaretAtEnd(1)
    await userEvent.keyboard('2')

    expect(getCode()).toBe('1|2||')
  })

  it('should delete the characters one by one with Backspace', async () => {
    await render(<ControlledOtpInput value="1234" />)
    await getCell(FOURTH).click()
    await userEvent.keyboard('{Backspace}{Backspace}')

    expect(getCode()).toBe('1|2||')
    await expect.element(getCell(2)).toHaveFocus()
  })

  it('should move between the inputs with the keyboard', async () => {
    await render(<ControlledOtpInput value="1234" />)
    await getCell(2).click()
    await userEvent.keyboard('{ArrowRight}')

    await expect.element(getCell(THIRD)).toHaveFocus()

    await userEvent.keyboard('{Home}')

    await expect.element(getCell(1)).toHaveFocus()

    await userEvent.keyboard('{End}{ArrowLeft}')

    await expect.element(getCell(THIRD)).toHaveFocus()
  })

  it('should paste over an input that holds the letter of the paste shortcut', async () => {
    await render(<ControlledOtpInput value="vvvv" />)
    await pasteInCell(1, '1234')

    expect(getCode()).toBe('1|2|3|4')
  })

  it('should fill every input when the browser autofills the first one', async () => {
    const handleComplete = vi.fn(() => {})
    await render(<ControlledOtpInput onComplete={handleComplete} />)
    await getCell(1).fill('1234')

    expect(getCode()).toBe('1|2|3|4')
    expect(handleComplete).toHaveBeenCalledWith('1234')
  })

  it('should call onBlur only when the focus leaves the whole component', async () => {
    const handleBlur = vi.fn(() => {})
    await render(<ControlledOtpInput value="12" onBlur={handleBlur} />)
    await getCell(1).click()
    await getCell(2).click()

    expect(handleBlur).not.toHaveBeenCalled()

    await page.getByLabelText('Clipboard source').click()

    expect(handleBlur).toHaveBeenCalledTimes(1)
    expect(handleBlur).toHaveBeenCalledWith('12', false)
  })

  it('should disable every input', async () => {
    await render(<MuiOtpInput disabled />)

    await expect.element(getCell(1)).toBeDisabled()
    expect(
      page.getByRole('textbox', { disabled: false }).elements()
    ).toHaveLength(0)
  })

  it('should resolve the slotProps functions of the consumer', async () => {
    await render(
      <MuiOtpInput
        slotProps={{
          textField: ({ index }) => {
            return {
              placeholder: String(index),
              slotProps: {
                htmlInput: () => {
                  return { inputMode: 'numeric' }
                }
              }
            }
          }
        }}
      />
    )

    await expect.element(getCell(1)).toHaveAttribute('inputmode', 'numeric')
    await expect.element(getCell(2)).toHaveAttribute('placeholder', '1')
  })

  it('should read its default props from the theme', async () => {
    const components = {
      MuiButton: {},
      MuiOtpInput: {
        defaultProps: { length: 6 },
        styleOverrides: {
          root: {
            variants: [{ props: { length: 6 }, style: { gap: '3px' } }]
          }
        }
      }
    }
    const theme = createTheme({ components })
    await render(
      <ThemeProvider theme={theme}>
        <MuiOtpInput />
      </ThemeProvider>
    )

    expect(getCode()).toBe('|||||')
    expect(document.querySelector(`.${otpInputClasses.root}`)).toHaveStyle({
      gap: '3px'
    })
  })
})

describe('components/MuiOtpInput in a form', () => {
  it('should keep its own value and send it with the form', async () => {
    const { container } = await render(
      <form>
        <MuiOtpInput name="code" defaultValue="12" />
      </form>
    )
    await getCell(THIRD).click()
    await userEvent.keyboard('34')

    expect(getCode()).toBe('1|2|3|4')

    const form = container.querySelector('form')

    expect(form).toHaveFormValues({ code: '1234' })

    form?.reset()

    await expect.poll(getCode).toBe('1|2||')
  })

  it('should reset after the action of the form', async () => {
    await render(<ActionForm />)
    await getCell(1).click()
    await userEvent.keyboard('12')
    await page.getByRole('button', { name: 'Send' }).click()

    await expect.element(page.getByText('Sent')).toBeVisible()
    expect(getCode()).toBe('|||')
  })

  it('should keep its value when the reset of the form is prevented', async () => {
    await render(
      <>
        <form
          onReset={(event) => {
            event.preventDefault()
          }}
        >
          <MuiOtpInput />
        </form>
        <form>
          <MuiOtpInput name="other" length={1} />
        </form>
      </>
    )
    const [, otherForm] = document.forms
    await getCells().first().click()
    await userEvent.keyboard('12')
    await getCells().last().click()
    await userEvent.keyboard('3')

    expect(getCode()).toBe('1|2|||3')

    for (const form of document.forms) {
      form.reset()
    }

    await expect
      .poll(() => {
        return otherForm
      })
      .toHaveFormValues({ other: '' })
    expect(getCode()).toBe('1|2|||')
  })

  it('should add the classes of the consumer to its own', async () => {
    await render(
      <MuiOtpInput disabled classes={{ root: 'my-root', textField: 'mine' }} />
    )
    const root = document.querySelector('.my-root')

    expect(root).toHaveClass(otpInputClasses.root, otpInputClasses.disabled)
    expect(root?.querySelectorAll('.mine')).toHaveLength(FOURTH)
  })
})

describe('components/MuiOtpInput groups', () => {
  it('should derive the length from the groups and separate them', async () => {
    await render(<MuiOtpInput groups={[1, 2, 2]} separator="·" />)

    expect(getCode()).toBe('||||')
    expect(page.getByText('·').elements()).toHaveLength(2)
  })

  it('should type across the groups, with no separator in the value', async () => {
    const handleChange = vi.fn(() => {})
    await render(<ControlledOtpInput groups={[2, 2]} onChange={handleChange} />)
    await getCell(1).click()
    await userEvent.keyboard('1234')

    expect(handleChange).toHaveBeenLastCalledWith('1234')
  })

  it.each(['-', '·', <span key="separator">/</span>])(
    'should ignore the dash that is typed with %s',
    async (separator) => {
      await render(<ControlledOtpInput groups={[2, 2]} separator={separator} />)
      await getCell(1).click()
      await userEvent.keyboard('12-34')

      expect(getCode()).toBe('1|2|3|4')
    }
  )

  it('should paste a code written with its separator and spaces', async () => {
    await render(<ControlledOtpInput groups={[2, 2]} />)
    await pasteInCell(1, ' 12 - 34 ')

    expect(getCode()).toBe('1|2|3|4')
  })
})
