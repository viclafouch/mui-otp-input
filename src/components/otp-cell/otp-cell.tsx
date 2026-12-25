import React from 'react'
import type { TextFieldProps } from '@mui/material/TextField'
import { mergeSlotProps, useForkRef } from '@mui/material/utils'
import type {
  MuiOtpInputProps,
  MuiOtpInputTextFieldOwnerState
} from '@shared/types/mui-otp-input'
import { CellTextField } from './otp-cell.styled'

type OtpCellProps = TextFieldProps & {
  component: NonNullable<MuiOtpInputProps['slots']>['textField']
  ownerState: MuiOtpInputTextFieldOwnerState
  cellRef: React.Ref<HTMLInputElement>
}

export const OtpCell = ({
  component,
  ownerState,
  cellRef,
  inputRef,
  slotProps,
  ...restTextFieldProps
}: OtpCellProps) => {
  const handleInputRef = useForkRef(cellRef, inputRef)
  const { index, length } = ownerState
  const TextFieldSlot = component ?? CellTextField

  return (
    <TextFieldSlot
      autoComplete="one-time-code"
      {...restTextFieldProps}
      ownerState={ownerState}
      inputRef={handleInputRef}
      slotProps={{
        ...slotProps,
        htmlInput: mergeSlotProps(slotProps?.htmlInput, {
          'aria-label': restTextFieldProps.label
            ? undefined
            : `Character ${index + 1} of ${length}`,
          autoCapitalize: 'none',
          autoCorrect: 'off',
          spellCheck: false
        })
      }}
    />
  )
}
