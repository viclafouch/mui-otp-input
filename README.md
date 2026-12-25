<div align="center">
<h1>MUI OTP input</h1>
  <p>An OTP input designed for the React library <a href="https://mui.com/">MUI</a></p>
</div>
<div align="center">

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/viclafouch/mui-otp-input/blob/main/LICENSE)
![ts](https://badgen.net/badge/Built%20With/TypeScript/blue)
[![npm](https://img.shields.io/npm/v/mui-one-time-password-input)](https://www.npmjs.com/package/mui-one-time-password-input)

<div align="center">
  <img src="https://github.com/viclafouch/mui-otp-input/blob/main/mui-otp-input.gif" width="100%" />
</div>


</div>

## Installation

```bash
npm install mui-one-time-password-input
```

## Usage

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

## [Documentation](https://viclafouch.github.io/mui-otp-input/)

## Migrate from v7 to v8

### Renamed

The component now follows the conventions of MUI: see [Customization](https://viclafouch.github.io/mui-otp-input/docs/css/).

| Before | Now |
| --- | --- |
| `TextFieldsProps` | `slotProps.textField` |
| `TextFieldsProps={(index) => …}` | `slotProps={{ textField: ({ index }) => … }}` |
| `.MuiOtpInput-Box` | `.MuiOtpInput-root` |
| `.MuiOtpInput-TextField` | `.MuiOtpInput-textField` |
| `.MuiOtpInput-TextField-3` | `.MuiOtpInput-textField:nth-of-type(3)` |

### Changed

- MUI 9 and React 19 are required. With MUI 7 or React 18, stay on v7.
- Without a `value`, the component keeps its own. Start a controlled value at `''`, never at `undefined`.
- The code is compiled by the [React Compiler](https://react.dev/reference/react-compiler/compiling-libraries).
- The supported browsers are [those of MUI 9](https://mui.com/material-ui/getting-started/supported-platforms/): Chrome 117, Edge 121, Firefox 121 and Safari 17.
- `transpilePackages` is no longer needed in Next.js.
- New props: `disabled`, `groups`, `separator`, `defaultValue` and `name`.
- Each input has an accessible name, such as "Character 1 of 6". A test that finds an input by its name or its label may change.
- A paste drops the spaces of the code, and `validateChar` also checks a code that the browser autofills.
- The published file is now `dist/index.js`. An import of `mui-one-time-password-input` stays the same. An import of `mui-one-time-password-input/dist/mui-one-time-password-input.es.js` must become `mui-one-time-password-input`.
- `package.json` has no `main` field anymore, only `exports`. A tool that does not read `exports`, such as webpack 4, no longer finds the package.
- The package declares `sideEffects: false`, so a bundler drops what your app does not use.

## Changelog

Go to [Github Releases](https://github.com/viclafouch/mui-otp-input/releases)

## TypeScript

This library comes with TypeScript "typings". If you happen to find any bugs in those, create an issue.

### 🐛 Bugs

Please file an issue for bugs, missing documentation, or unexpected behavior.

### 💡 Feature Requests

Please file an issue to suggest new features. Vote on feature requests by adding
a 👍. This helps maintainers prioritize what to work on.

## LICENSE

MIT
