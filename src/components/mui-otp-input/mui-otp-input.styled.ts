import type React from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { styled } from '@mui/material/styles'

type RootProps = BoxProps & {
  ownerState: object
}

export const Root: React.ComponentType<RootProps> = styled(Box, {
  name: 'MuiOtpInput',
  slot: 'Root'
})({
  display: 'flex',
  gap: '20px',
  alignItems: 'center'
})

export const Separator: React.ComponentType<React.ComponentProps<'span'>> =
  styled('span', {
    name: 'MuiOtpInput',
    slot: 'Separator'
  })({})
