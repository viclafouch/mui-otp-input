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

## Next.js and TanStack Start

The components render on the server and carry `'use client'`: import them from a Server Component or a Client Component, with nothing to transpile.

In the App Router, MUI needs [its cache provider](https://mui.com/material-ui/integrations/nextjs/) in the root layout. Without it, React reports a hydration error, for any MUI component.

With `defaultValue` and `name`, a component keeps its own value and sends it with its form. A Server Component can use it without any state:

```jsx
<form action={save}>
  <MuiOtpInput name="code" />
</form>
```

## Congratulations!

That's all, now let's deep dive into the [props](/docs/api-reference).
