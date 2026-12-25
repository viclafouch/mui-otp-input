import React from 'react'
import type { TextFieldProps } from '@mui/material/TextField'
import { mergeSlotProps, useForkRef } from '@mui/material/utils'
import { CellTextField } from './otp-cell.styled'

type OtpCellProps = TextFieldProps & {
  index: number
  length: number
  cellRef: React.Ref<HTMLInputElement>
}

export const OtpCell = ({
  index,
  length,
  cellRef,
  className,
  inputRef,
  slotProps,
  ...restTextFieldProps
}: OtpCellProps) => {
  const handleInputRef = useForkRef(cellRef, inputRef)
  const position = index + 1

  return (
    <CellTextField
      autoComplete="one-time-code"
      {...restTextFieldProps}
      inputRef={handleInputRef}
      className={`MuiOtpInput-TextField MuiOtpInput-TextField-${position} ${className || ''}`}
      slotProps={{
        ...slotProps,
        htmlInput: mergeSlotProps(slotProps?.htmlInput, {
          'aria-label': restTextFieldProps.label
            ? undefined
            : `Character ${position} of ${length}`,
          autoCapitalize: 'none',
          autoCorrect: 'off',
          spellCheck: false
        })
      }}
    />
  )
}
