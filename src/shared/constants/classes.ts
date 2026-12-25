import generateUtilityClasses from '@mui/material/generateUtilityClasses'

export const otpInputClasses = generateUtilityClasses('MuiOtpInput', [
  'root',
  'textField',
  'separator',
  'disabled'
])

export type MuiOtpInputClasses = typeof otpInputClasses
