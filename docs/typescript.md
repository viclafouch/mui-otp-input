> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-otp-input/llms.txt

# TypeScript

> Use MuiOtpInput with its types, in a complete example.

The package ships its types. The props are defined within the `MuiOtpInputProps` type.

```tsx
import React from 'react'
import { MuiOtpInput } from 'mui-one-time-password-input'

const MyComponent = () => {
  const [value, setValue] = React.useState<string>('')

  const handleChange = (newValue: string) => {
    setValue(newValue)
  }

  const handleComplete = (finalValue: string) => {
    console.log(finalValue)
  }

  return (
    <MuiOtpInput
      value={value}
      onChange={handleChange}
      onComplete={handleComplete}
      length={8}
      autoFocus
      validateChar={(character: string, index: number) => true}
    />
  )
}
```
