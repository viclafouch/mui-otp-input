<div align="center">
  <img src="https://viclafouch.github.io/mui-otp-input/img/logo.svg" height="80" alt="" />
  <h1>MUI OTP input</h1>
  <p>A one-time password input for <a href="https://mui.com/">MUI</a></p>
  <img src="https://github.com/viclafouch/mui-otp-input/blob/main/mui-otp-input.gif" width="100%" alt="The one-time password input in use" />
</div>

```bash
npm install mui-one-time-password-input
```

It needs MUI 9 and React 19.

```jsx
import React from 'react'
import { MuiOtpInput } from 'mui-one-time-password-input'

const MyComponent = () => {
  const [code, setCode] = React.useState('')

  return <MuiOtpInput length={6} value={code} onChange={(newCode) => setCode(newCode)} />
}
```

[Documentation](https://viclafouch.github.io/mui-otp-input/) · [llms.txt](https://viclafouch.github.io/mui-otp-input/llms.txt) · [Releases](https://github.com/viclafouch/mui-otp-input/releases) · [MIT License](https://github.com/viclafouch/mui-otp-input/blob/main/LICENSE)
