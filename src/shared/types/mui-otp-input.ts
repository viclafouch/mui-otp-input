import type React from 'react'
import type { BoxProps } from '@mui/material/Box'
import type { TextFieldProps } from '@mui/material/TextField'
import type { MuiOtpInputClasses } from '@shared/constants/classes'
import type { SlotPropsOf } from '@shared/helpers/slots'

export type MuiOtpInputTextFieldProps = Omit<
  TextFieldProps,
  | 'autoFocus'
  | 'defaultValue'
  | 'multiline'
  | 'name'
  | 'onChange'
  | 'select'
  | 'value'
>

type SeparatorProps = React.ComponentProps<'span'>

export type MuiOtpInputProps = Omit<
  BoxProps,
  'children' | 'classes' | 'defaultValue' | 'onBlur' | 'onChange'
> & {
  value?: string
  defaultValue?: string
  name?: string
  length?: number
  groups?: readonly number[]
  separator?: React.ReactNode
  autoFocus?: boolean
  disabled?: boolean
  classes?: Partial<MuiOtpInputClasses>
  onChange?: (value: string) => void
  onComplete?: (value: string) => void
  onBlur?: (value: string, isCompleted: boolean) => void
  validateChar?: (character: string, index: number) => boolean
  slots?: {
    textField?: React.ElementType<
      TextFieldProps & { ownerState: MuiOtpInputTextFieldOwnerState }
    >
  }
  slotProps?: {
    textField?: SlotPropsOf<
      MuiOtpInputTextFieldProps,
      MuiOtpInputTextFieldOwnerState
    >
    separator?: SlotPropsOf<SeparatorProps, MuiOtpInputOwnerState>
  }
}

export type MuiOtpInputOwnerState = MuiOtpInputProps & {
  value: string
  length: number
  disabled: boolean
}

export type MuiOtpInputTextFieldOwnerState = MuiOtpInputOwnerState & {
  index: number
}
