import React from 'react'
import { action } from 'storybook/actions'
import preview from '@storybook-config/preview'
import { MuiOtpInput, type MuiOtpInputProps } from './index'

const GROUP_SIZE = 4

const meta = preview.meta({
  title: 'MuiOtpInput',
  component: MuiOtpInput
})

type ControlledOtpInputProps = MuiOtpInputProps

const ControlledOtpInput = (props: ControlledOtpInputProps) => {
  const [value, setValue] = React.useState('')

  return (
    <MuiOtpInput
      {...props}
      onComplete={(code) => {
        action('onComplete')(code)
      }}
      value={value}
      onChange={setValue}
    />
  )
}

export const Primary = meta.story({
  args: { length: 6, sx: { maxWidth: 400, gap: 1 } },
  render: (args) => {
    return <ControlledOtpInput {...args} />
  }
})

export const Groups = meta.story({
  args: {
    groups: [GROUP_SIZE, GROUP_SIZE],
    separator: '-',
    sx: { maxWidth: 500, gap: 1 }
  },
  render: (args) => {
    return <ControlledOtpInput {...args} />
  }
})
