import type React from 'react'
import type { BoxProps as MuiBoxProps } from '@mui/material/Box'
import type { TextFieldProps as MuiTextFieldProps } from '@mui/material/TextField'

type TextFieldProps = Omit<
  MuiTextFieldProps,
  'onChange' | 'select' | 'multiline' | 'defaultValue' | 'value' | 'autoFocus'
>

type BoxProps = Omit<MuiBoxProps, 'onChange' | 'onBlur'>

type BaseMuiOtpInputProps = {
  value?: string
  length?: number
  groups?: readonly number[]
  separator?: React.ReactNode
  autoFocus?: boolean
  disabled?: boolean
  TextFieldsProps?:
    | TextFieldProps
    | ((index: number) => TextFieldProps | undefined)
  onComplete?: (value: string) => void
  validateChar?: (character: string, index: number) => boolean
  onChange?: (value: string) => void
  onBlur?: (value: string, isCompleted: boolean) => void
}

export type MuiOtpInputProps = BoxProps & BaseMuiOtpInputProps
