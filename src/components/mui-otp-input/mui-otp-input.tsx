'use client'

import React from 'react'
import { HiddenInput } from '@components/hidden-input/hidden-input'
import { OtpCell } from '@components/otp-cell/otp-cell'
import { useTheme, useThemeProps } from '@mui/material/styles'
import {
  mergeSlotProps,
  useControlled,
  useEventCallback,
  useForkRef
} from '@mui/material/utils'
import { otpInputClasses } from '@shared/constants/classes'
import { KEYBOARD_KEY } from '@shared/constants/event'
import { sum, updateIndex } from '@shared/helpers/array'
import {
  cleanPastedCode,
  getCharacters,
  getCompletion,
  insertText,
  matchIsEndOfGroup,
  matchIsSeparator
} from '@shared/helpers/code'
import {
  getIndexOfNavigationKey,
  matchIsTypedCharacter
} from '@shared/helpers/keyboard'
import { joinClassNames, resolveSlotProps } from '@shared/helpers/slots'
import { useFormReset } from '@shared/hooks/use-form-reset'
import type {
  MuiOtpInputOwnerState,
  MuiOtpInputProps
} from '@shared/types/mui-otp-input'
import { Root, Separator } from './mui-otp-input.styled'

export const MuiOtpInput = (inProps: MuiOtpInputProps) => {
  const props = useThemeProps({ props: inProps, name: 'MuiOtpInput' })
  const {
    value: valueFromProps,
    defaultValue = '',
    name,
    length: lengthFromProps = 4,
    groups,
    separator = '-',
    autoFocus = false,
    disabled = false,
    onChange,
    onComplete,
    onBlur,
    validateChar,
    classes,
    className,
    slots,
    slotProps,
    ref,
    ...restBoxProps
  } = props
  const isRtl = useTheme().direction === 'rtl'
  const [value, setValue] = useControlled({
    controlled: valueFromProps,
    default: defaultValue,
    name: 'MuiOtpInput',
    state: 'value'
  })
  const length = groups ? sum(groups) : lengthFromProps
  const ownerState: MuiOtpInputOwnerState = {
    ...props,
    value,
    length,
    separator,
    autoFocus,
    disabled
  }
  const characters = getCharacters(value, length)
  const cells = characters.map((character, index) => {
    return { character, index }
  })
  const rootRef = React.useRef<HTMLDivElement>(null)
  const handleRootRef = useForkRef(rootRef, ref)
  const inputElementsRef = React.useRef<(HTMLInputElement | null)[]>([])
  const handleLengthChange = useEventCallback((newLength: number) => {
    const { isCompleted, finalValue } = getCompletion(value, newLength)

    if (isCompleted) {
      onComplete?.(finalValue)
    }
  })

  React.useEffect(() => {
    handleLengthChange(length)
  }, [length, handleLengthChange])

  React.useLayoutEffect(() => {
    if (autoFocus) {
      inputElementsRef.current[0]?.focus()
    }
  }, [autoFocus])

  useFormReset(rootRef, () => {
    setValue(defaultValue)
  })

  const getIndexOfElement = (element: EventTarget | null) => {
    return inputElementsRef.current.findIndex((inputElement) => {
      return inputElement !== null && inputElement === element
    })
  }

  const selectCell = (index: number) => {
    inputElementsRef.current[index]?.select()
  }

  const matchIsCharValid = (character: string, index: number) => {
    const isSeparator =
      Boolean(groups) && matchIsSeparator(character, separator)

    return !isSeparator && (!validateChar || validateChar(character, index))
  }

  const updateValue = (newCharacters: readonly string[]) => {
    const newValue = newCharacters.join('')
    setValue(newValue)
    onChange?.(newValue)

    const { isCompleted, finalValue } = getCompletion(newValue, length)

    if (isCompleted) {
      onComplete?.(finalValue)
    }

    return newValue
  }

  const insertCode = (text: string, fromIndex: number) => {
    const newCharacters = insertText({
      characters,
      text: cleanPastedCode(text, groups ? separator : undefined),
      fromIndex,
      matchIsCharValid
    })

    if (newCharacters.length === fromIndex) {
      return
    }

    const newValue = updateValue(newCharacters)
    selectCell(Math.min(newValue.length, length - 1))
  }

  const handleCellChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const text = event.target.value
    const index = getIndexOfElement(event.target)
    const isAutofilledCode =
      index === 0 &&
      text.length > 1 &&
      (characters[1] === '' || !matchIsTypedCharacter(event.nativeEvent))

    if (isAutofilledCode) {
      insertCode(text, 0)

      return
    }

    const character = text[0] ?? ''
    const indexToFill = characters[index] ? index : value.length

    if (character !== '' && !matchIsCharValid(character, indexToFill)) {
      queueMicrotask(() => {
        selectCell(index)
      })

      return
    }

    const newValue = updateValue(updateIndex(characters, index, character))

    if (character !== '') {
      selectCell(Math.min(newValue.length, index + 1))
    } else if (newValue.length <= index) {
      selectCell(index - 1)
    }
  }

  const handleBackspace = (event: React.KeyboardEvent, index: number) => {
    const inputElement = inputElementsRef.current[index]
    const isCaretBeforeCharacter =
      inputElement?.selectionStart === 0 && inputElement.selectionEnd === 0

    if (!characters[index]) {
      event.preventDefault()
      selectCell(index - 1)
    } else if (isCaretBeforeCharacter) {
      event.preventDefault()
      const newValue = updateValue(updateIndex(characters, index, ''))

      if (newValue.length <= index) {
        selectCell(index - 1)
      }
    }
  }

  const handleCellKeyDown = (event: React.KeyboardEvent) => {
    const isShortcut = event.ctrlKey || event.metaKey || event.altKey

    if (isShortcut) {
      return
    }

    const index = getIndexOfElement(event.target)
    const indexToSelect =
      characters[index] === event.key
        ? index + 1
        : getIndexOfNavigationKey(event.key, {
            index,
            length,
            isRtl
          })

    if (indexToSelect !== undefined) {
      event.preventDefault()
      selectCell(indexToSelect)
    } else if (event.key === KEYBOARD_KEY.backspace) {
      handleBackspace(event, index)
    }
  }

  const handleCellPaste = (event: React.ClipboardEvent) => {
    event.preventDefault()
    const targetIndex = getIndexOfElement(event.target)
    const fromIndex = characters.findIndex((character, index) => {
      return character === '' || index === targetIndex
    })
    insertCode(event.clipboardData.getData('text/plain'), fromIndex)
  }

  const handleCellBlur = (event: React.FocusEvent) => {
    if (getIndexOfElement(event.relatedTarget) === -1) {
      const { isCompleted, finalValue } = getCompletion(value, length)
      onBlur?.(finalValue, isCompleted)
    }
  }

  return (
    <Root
      {...restBoxProps}
      ref={handleRootRef}
      ownerState={ownerState}
      className={joinClassNames(
        otpInputClasses.root,
        disabled && otpInputClasses.disabled,
        classes?.root,
        disabled && classes?.disabled,
        className
      )}
    >
      {cells.map(({ character, index }) => {
        const cellOwnerState = { ...ownerState, index }
        const textFieldProps = resolveSlotProps(
          slotProps?.textField,
          cellOwnerState
        )

        return (
          <React.Fragment key={index}>
            <OtpCell
              {...textFieldProps}
              component={slots?.textField}
              ownerState={cellOwnerState}
              cellRef={(inputElement) => {
                inputElementsRef.current[index] = inputElement
              }}
              disabled={disabled || textFieldProps?.disabled}
              value={character}
              className={joinClassNames(
                otpInputClasses.textField,
                classes?.textField,
                textFieldProps?.className
              )}
              onChange={handleCellChange}
              onPaste={(event) => {
                textFieldProps?.onPaste?.(event)
                handleCellPaste(event)
              }}
              onFocus={(event) => {
                textFieldProps?.onFocus?.(event)
                event.target.select()
              }}
              onKeyDown={(event) => {
                textFieldProps?.onKeyDown?.(event)
                handleCellKeyDown(event)
              }}
              onBlur={(event) => {
                textFieldProps?.onBlur?.(event)
                handleCellBlur(event)
              }}
            />
            {groups && matchIsEndOfGroup(groups, index) ? (
              <Separator
                {...mergeSlotProps(
                  resolveSlotProps(slotProps?.separator, ownerState),
                  {
                    className: joinClassNames(
                      otpInputClasses.separator,
                      classes?.separator
                    ),
                    'aria-hidden': true,
                    children: separator
                  }
                )}
                ownerState={ownerState}
              />
            ) : null}
          </React.Fragment>
        )
      })}
      <HiddenInput name={name} value={value} disabled={disabled} />
    </Root>
  )
}
