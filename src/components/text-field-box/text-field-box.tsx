import React from 'react'
import type { TextFieldProps } from '@mui/material/TextField'
import { TextFieldStyled } from './text-field-box.styled'

type TextFieldBoxProps = TextFieldProps

export const TextFieldBox = (props: TextFieldBoxProps) => {
  return <TextFieldStyled {...props} />
}
