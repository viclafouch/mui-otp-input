import React from 'react'
import TextFieldBox from '@components/TextFieldBox/TextFieldBox'
import Box from '@mui/material/Box'
import { KEYBOARD_KEY } from '@shared/constants/event'
import {
  getFilledArray,
  joinArrayStrings,
  mergeArrayStringFromIndex,
  updateIndex
} from '@shared/helpers/array'
import { mergeRefs } from '@shared/helpers/react'
import { split } from '@shared/helpers/string'
import { useEvent } from '@shared/hooks/useEvent'
import type { MuiOtpInputProps } from './index.types'

export type { MuiOtpInputProps }

const defaultValidateChar = () => {
  return true
}

const BASE_BOX_SX = {
  display: 'flex',
  gap: '20px',
  alignItems: 'center'
} as const

const getEffectiveLength = (length: number, groups?: number[]) => {
  if (!Array.isArray(groups) || groups.length === 0) {
    return length
  }

  return groups.reduce((total, size) => {
    return total + size
  }, 0)
}

const getGroupEndIndexes = (groups?: number[]) => {
  const indexes = new Set<number>()

  if (!Array.isArray(groups) || groups.length <= 1) {
    return indexes
  }

  let runningSum = 0

  for (let groupIndex = 0; groupIndex < groups.length - 1; groupIndex += 1) {
    runningSum += groups[groupIndex]
    indexes.add(runningSum - 1)
  }

  return indexes
}

const formatGroupedValue = (
  rawValue: string,
  groups: number[],
  separatorStr: string
) => {
  const parts: string[] = []
  let offset = 0

  for (const groupSize of groups) {
    if (offset >= rawValue.length) {
      break
    }

    parts.push(rawValue.slice(offset, offset + groupSize))
    offset += groupSize
  }

  return parts.join(separatorStr)
}

const getSeparatorConfig = ({
  groups,
  separator,
  includeSeparatorInValue
}: {
  groups?: number[]
  separator?: React.ReactNode
  includeSeparatorInValue: boolean
}) => {
  const hasGroups = Array.isArray(groups) && groups.length > 0
  const separatorStr = typeof separator === 'string' ? separator : ''
  const shouldIncludeSeparator =
    includeSeparatorInValue &&
    hasGroups &&
    groups.length > 1 &&
    separatorStr.length > 0

  const stripSeparator = (inputValue: string) => {
    return shouldIncludeSeparator
      ? inputValue.split(separatorStr).join('')
      : inputValue
  }

  const formatOutputValue = (rawValue: string) => {
    if (!shouldIncludeSeparator || !groups) {
      return rawValue
    }

    return formatGroupedValue(rawValue, groups, separatorStr)
  }

  return {
    stripSeparator,
    formatOutputValue
  }
}

const matchIsCharValid = (
  validateChar: MuiOtpInputProps['validateChar'],
  character: string,
  index: number
) => {
  return typeof validateChar !== 'function'
    ? true
    : validateChar(character, index)
}

const getCharactersFromItems = (items: { character: string }[]) => {
  return items.map(({ character }) => {
    return character
  })
}

const focusInputAt = (
  items: { inputRef: React.RefObject<HTMLInputElement | null> }[],
  inputIndex: number
) => {
  items[inputIndex]?.inputRef.current?.focus()
}

const selectInputAt = (
  items: { inputRef: React.RefObject<HTMLInputElement | null> }[],
  inputIndex: number
) => {
  items[inputIndex]?.inputRef.current?.select()
}

const resolveTextFieldsProps = (
  TextFieldsProps: MuiOtpInputProps['TextFieldsProps'],
  index: number
) => {
  return typeof TextFieldsProps === 'function'
    ? TextFieldsProps(index) || {}
    : TextFieldsProps || {}
}

const renderGroupSeparator = (
  separator: React.ReactNode,
  groupEndIndexes: Set<number>,
  index: number
) => {
  if (
    separator === undefined ||
    separator === null ||
    !groupEndIndexes.has(index)
  ) {
    return null
  }

  return (
    <Box component="span" className="MuiOtpInput-Separator">
      {separator}
    </Box>
  )
}

const MuiOtpInput = React.forwardRef(
  (props: MuiOtpInputProps, propRef: MuiOtpInputProps['ref']) => {
    const {
      value = '',
      length = 4,
      groups,
      separator,
      includeSeparatorInValue = false,
      autoFocus = false,
      onChange,
      TextFieldsProps,
      onComplete,
      validateChar = defaultValidateChar,
      className,
      onBlur,
      sx,
      ...restBoxProps
    } = props

    const effectiveLength = getEffectiveLength(length, groups)
    const groupEndIndexes = getGroupEndIndexes(groups)
    const { stripSeparator, formatOutputValue } = getSeparatorConfig({
      groups,
      separator,
      includeSeparatorInValue
    })

    const initialValue = React.useRef(value)
    const onCallbackEvent = useEvent(onComplete)

    const matchIsCompletedEvent = useEvent((filledStrings: string) => {
      const rawValue = stripSeparator(filledStrings).slice(0, effectiveLength)
      const finalValue = formatOutputValue(rawValue)

      return {
        isCompleted: rawValue.length === effectiveLength,
        rawLength: rawValue.length,
        finalValue
      }
    })

    React.useEffect(() => {
      const { isCompleted, finalValue } = matchIsCompletedEvent(
        initialValue.current
      )

      if (isCompleted) {
        onCallbackEvent(finalValue)
      }
    }, [effectiveLength, onCallbackEvent, matchIsCompletedEvent])

    const rawInputValue = stripSeparator(value as string)

    const valueSplitted = getFilledArray(effectiveLength, (_, index) => {
      return {
        character: rawInputValue[index] || '',
        inputRef: React.createRef<HTMLInputElement>()
      }
    })

    const getIndexByInputElement = (inputElement: HTMLInputElement) => {
      return valueSplitted.findIndex(({ inputRef }) => {
        return inputRef.current === inputElement
      })
    }

    const replaceCharOfValue = (charIndex: number, charValue: string) => {
      const newValueSplitted = updateIndex(
        getCharactersFromItems(valueSplitted),
        charIndex,
        charValue
      )

      return formatOutputValue(joinArrayStrings(newValueSplitted))
    }

    const manageCaretForNextInput = (currentInputIndex: number) => {
      if (currentInputIndex + 1 === effectiveLength) {
        return
      }

      if (valueSplitted[currentInputIndex + 1].character) {
        selectInputAt(valueSplitted, currentInputIndex + 1)
      } else {
        focusInputAt(valueSplitted, currentInputIndex + 1)
      }
    }

    const handleOneInputChange = (
      event: React.ChangeEvent<HTMLInputElement>
    ) => {
      const currentInputIndex = getIndexByInputElement(event.target)

      if (currentInputIndex === 0 && event.target.value.length > 1) {
        const { finalValue, isCompleted, rawLength } = matchIsCompletedEvent(
          event.target.value
        )
        onChange?.(finalValue)

        if (isCompleted) {
          onComplete?.(finalValue)
        }

        selectInputAt(valueSplitted, rawLength - 1)

        return
      }

      const initialChar = event.target.value[0] || ''
      let character = initialChar

      if (
        character &&
        !matchIsCharValid(validateChar, character, currentInputIndex)
      ) {
        character = ''
      }

      const newValue = replaceCharOfValue(currentInputIndex, character)

      onChange?.(newValue)

      const { isCompleted, finalValue, rawLength } =
        matchIsCompletedEvent(newValue)

      if (isCompleted) {
        onComplete?.(finalValue)
      }

      if (character !== '') {
        if (rawLength - 1 < currentInputIndex) {
          selectInputAt(valueSplitted, rawLength)
        } else {
          manageCaretForNextInput(currentInputIndex)
        }
      } else if (initialChar === '' && rawLength <= currentInputIndex) {
        selectInputAt(valueSplitted, currentInputIndex - 1)
      }
    }

    const handleOneInputKeyDown = (
      event: React.KeyboardEvent<HTMLDivElement>
    ) => {
      const inputElement = event.target as HTMLInputElement
      const startPos = inputElement.selectionStart
      const endPos = inputElement.selectionEnd
      const currentInputIndex = getIndexByInputElement(inputElement)
      const isCaretBeforeChar = startPos === 0 && endPos === 0

      if (inputElement.value === event.key) {
        event.preventDefault()
        manageCaretForNextInput(currentInputIndex)
      } else if (KEYBOARD_KEY.backspace === event.key) {
        if (!inputElement.value) {
          event.preventDefault()

          selectInputAt(valueSplitted, currentInputIndex - 1)
        } else if (isCaretBeforeChar) {
          event.preventDefault()

          const newValue = replaceCharOfValue(currentInputIndex, '')
          onChange?.(newValue)

          if (stripSeparator(newValue).length <= currentInputIndex) {
            selectInputAt(valueSplitted, currentInputIndex - 1)
          }
        }
      } else if (KEYBOARD_KEY.left === event.key) {
        event.preventDefault()
        selectInputAt(valueSplitted, currentInputIndex - 1)
      } else if (KEYBOARD_KEY.right === event.key) {
        event.preventDefault()
        selectInputAt(valueSplitted, currentInputIndex + 1)
      } else if (KEYBOARD_KEY.home === event.key) {
        event.preventDefault()
        selectInputAt(valueSplitted, 0)
      } else if (KEYBOARD_KEY.end === event.key) {
        event.preventDefault()
        selectInputAt(valueSplitted, valueSplitted.length - 1)
      }
    }

    const handleOneInputPaste = (
      event: React.ClipboardEvent<HTMLDivElement>
    ) => {
      const content = stripSeparator(event.clipboardData.getData('text/plain'))
      const inputElement = event.target as HTMLInputElement
      const currentInputIndex = valueSplitted.findIndex(
        ({ character, inputRef }) => {
          return character === '' || inputRef.current === inputElement
        }
      )
      const currentCharacter = getCharactersFromItems(valueSplitted)

      const characters = mergeArrayStringFromIndex(
        currentCharacter,
        split(content),
        currentInputIndex
      ).map((character, index) => {
        return matchIsCharValid(validateChar, character, index) ? character : ''
      })

      const rawNewValue = joinArrayStrings(characters)
      const newValue = formatOutputValue(rawNewValue)
      onChange?.(newValue)

      const { isCompleted, finalValue } = matchIsCompletedEvent(newValue)

      if (isCompleted) {
        onComplete?.(finalValue)
        selectInputAt(valueSplitted, effectiveLength - 1)
      } else {
        selectInputAt(valueSplitted, rawNewValue.length)
      }
    }

    const handleBlur = (
      event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement, Element>
    ) => {
      const anInputIsFocused = valueSplitted.some(({ inputRef }) => {
        return inputRef.current === event.relatedTarget
      })

      if (!anInputIsFocused) {
        const { isCompleted, finalValue } = matchIsCompletedEvent(value)
        onBlur?.(finalValue, isCompleted)
      }
    }

    const sxItems = sx ? [sx].flat() : []

    return (
      <Box
        sx={[BASE_BOX_SX, ...sxItems]}
        ref={propRef}
        className={`MuiOtpInput-Box ${className || ''}`}
        {...restBoxProps}
      >
        {valueSplitted.map(({ character, inputRef }, index) => {
          const {
            onPaste,
            onFocus,
            onKeyDown,
            className: TextFieldClassName,
            onBlur: TextFieldOnBlur,
            inputRef: TextFieldInputRef,
            ...restTextFieldsProps
          } = resolveTextFieldsProps(TextFieldsProps, index)

          return (
            <React.Fragment key={index}>
              <TextFieldBox
                // eslint-disable-next-line jsx-a11y/no-autofocus -- OTP input requires autoFocus on first field for usability
                autoFocus={autoFocus ? index === 0 : false}
                autoComplete="one-time-code"
                value={character}
                inputRef={mergeRefs([inputRef, TextFieldInputRef])}
                className={`MuiOtpInput-TextField MuiOtpInput-TextField-${
                  index + 1
                } ${TextFieldClassName || ''}`}
                onPaste={(event) => {
                  event.preventDefault()
                  handleOneInputPaste(event)
                  onPaste?.(event)
                }}
                onFocus={(event) => {
                  event.preventDefault()
                  event.target.select()
                  onFocus?.(event)
                }}
                onChange={handleOneInputChange}
                onKeyDown={(event) => {
                  handleOneInputKeyDown(event)
                  onKeyDown?.(event)
                }}
                onBlur={(event) => {
                  TextFieldOnBlur?.(event)
                  handleBlur(event)
                }}
                {...restTextFieldsProps}
              />
              {renderGroupSeparator(separator, groupEndIndexes, index)}
            </React.Fragment>
          )
        })}
      </Box>
    )
  }
)

export { MuiOtpInput }
