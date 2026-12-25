import { inputBaseClasses } from '@mui/material/InputBase'
import { styled } from '@mui/material/styles'
import TextField, { type TextFieldProps } from '@mui/material/TextField'

export const CellTextField: React.ComponentType<TextFieldProps> = styled(
  TextField
)({
  [`& .${inputBaseClasses.input}`]: {
    textAlign: 'center'
  }
})
