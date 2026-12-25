---
sidebar_position: 1
---

# Getting Started

## Install
```bash
npm install mui-one-time-password-input
```

## Peer Dependencies

MUI OTP Input requires the following peer dependencies:

- `@mui/material` >= 9.0.0
- `@emotion/react` >= 11.5.0
- `@emotion/styled` >= 11.3.0
- `react` >= 19.0.0
- `react-dom` >= 19.0.0

These are typically already installed if you're using Material UI in your project.

## Simple usage

Here is a simple usage for using the component:

```jsx
import React from 'react'
import { MuiOtpInput } from 'mui-one-time-password-input'

const MyComponent = () => {
  const [otp, setOtp] = React.useState('')

  const handleChange = (newValue) => {
    setOtp(newValue)
  }

  return (
    <MuiOtpInput value={otp} onChange={handleChange} />
  )
}
```

## Next.js integration

The components carry `'use client'`: import them from a Server Component or a Client Component, with nothing to configure.

## Congratulations!

That's all, now let's deep dive into the [props](/docs/api-reference).
