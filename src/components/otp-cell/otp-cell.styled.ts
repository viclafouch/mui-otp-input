import type React from 'react'
import { inputBaseClasses } from '@mui/material/InputBase'
import { styled } from '@mui/material/styles'
import TextField, { type TextFieldProps } from '@mui/material/TextField'

type CellTextFieldProps = TextFieldProps & {
  ownerState: object
}

export const CellTextField: React.ComponentType<CellTextFieldProps> = styled(
  TextField,
  { name: 'MuiOtpInput', slot: 'textField' }
)({
  [`& .${inputBaseClasses.input}`]: {
    textAlign: 'center'
  }
})
