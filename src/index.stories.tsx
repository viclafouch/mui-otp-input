import React from 'react'
import { action } from 'storybook/actions'
import { createTheme, ThemeProvider } from '@mui/material'
import type { Meta, StoryFn } from '@storybook/react-vite'
import { MuiOtpInput } from './index'

export default {
  title: 'MuiOtpInput',
  component: MuiOtpInput
} satisfies Meta<typeof MuiOtpInput>

const theme = createTheme()

const handleComplete = (finalValue: string) => {
  action('onCompete')(finalValue)
}

export const Primary: StoryFn<typeof MuiOtpInput> = () => {
  const [value, setValue] = React.useState<string>('123456')

  const handleChange = (newValue: string) => {
    setValue(newValue)
  }

  return (
    <ThemeProvider theme={theme}>
      <MuiOtpInput
        length={5}
        // oxlint-disable-next-line jsx-a11y/no-autofocus -- intentional for story demo
        autoFocus
        sx={{ width: 300, gap: 1 }}
        onComplete={handleComplete}
        TextFieldsProps={(index: number) => {
          return {
            type: 'text',
            size: 'medium',
            placeholder: String(index)
          }
        }}
        value={value}
        onChange={handleChange}
      />
    </ThemeProvider>
  )
}
