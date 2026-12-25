import type React from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { styled } from '@mui/material/styles'

type RootProps = BoxProps & {
  ownerState: object
}

export const Root: React.ComponentType<RootProps> = styled(Box, {
  name: 'MuiOtpInput',
  slot: 'root'
})(({ theme }) => {
  return {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2)
  }
})

type SeparatorProps = React.ComponentProps<'span'> & {
  ownerState: object
}

export const Separator: React.ComponentType<SeparatorProps> = styled('span', {
  name: 'MuiOtpInput',
  slot: 'separator'
})(({ theme }) => {
  return {
    color: (theme.vars ?? theme).palette.text.secondary
  }
})
