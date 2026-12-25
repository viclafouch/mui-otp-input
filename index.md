> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-otp-input/llms.txt

# MUI OTP input

> An OTP input designed for the React library MUI

This file contains all documentation content in a single document following the llmstxt.org standard.

## Getting Started

### Install

```bash
npm install mui-one-time-password-input
```

It needs [MUI](https://mui.com/material-ui/getting-started/installation/) 9, with the styling engine that MUI installs, and React 19. It supports [the browsers of MUI](https://mui.com/material-ui/getting-started/supported-platforms/).

### Simple usage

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

### Next.js and TanStack Start

The components render on the server and carry `'use client'`: import them from a Server Component or a Client Component, with nothing to transpile.

In the App Router, MUI needs [its cache provider](https://mui.com/material-ui/integrations/nextjs/) in the root layout. Without it, React reports a hydration error, for any MUI component.

With `defaultValue` and `name`, a component keeps its own value and sends it with its form. A Server Component can use it without any state:

```jsx
<form action={save}>
  <MuiOtpInput name="code" />
</form>
```

---

## API Reference

The props are defined within `MuiOtpInputProps`.

### `value`

- Type: `string`
- Default: `undefined`: the component keeps its own value

Start a controlled value at `''`, not at `undefined`.

```tsx
<MuiOtpInput />
<MuiOtpInput value="A3B7" />
```

### `defaultValue`

- Type: `string`
- Default: `''`

The first value of a component that keeps its own value, without [`value`](#value).

```tsx
<MuiOtpInput name="code" defaultValue="12" />
```

### `name`

- Type: `string`
- Default: `undefined`

The name under which the form receives the whole code.

### `onChange`

- Type: `(value: string) => void`
- Default: `undefined`

Gets called once the user updates one of the inputs.

```tsx
const handleChange = (value) => {
  /**
  value: "A"
  **/
}

<MuiOtpInput onChange={handleChange} />
```

### `length`

- Type: `number`
- Default: `4`

Choose the number of inputs to display, it also represents the length of the final value.

```tsx
<MuiOtpInput length={6} />
```

### `groups`

- Type: `readonly number[]`
- Default: `undefined`

Splits the inputs into groups, with a [separator](#separator) between them. The sum of the groups replaces [`length`](#length).

```tsx
// [ ] [ ] [ ] [ ] - [ ] [ ] [ ] [ ]
<MuiOtpInput groups={[4, 4]} />
```

The value never contains the separator. The user can type or paste both forms, `12345678` and `1234-5678`. If your server expects the separator, add it when you send the code:

```tsx
const code = `${value.slice(0, 4)}-${value.slice(4)}`
```

### `separator`

- Type: `React.ReactNode`
- Default: `'-'`

What to display between two [groups](#groups).

```tsx
<MuiOtpInput groups={[3, 3]} separator="·" />
```

### `disabled`

- Type: `boolean`
- Default: `false`

Disables every input. To disable some of them, use [`slotProps.textField`](https://viclafouch.github.io/mui-otp-input/docs/css.md#slotprops).

```tsx
<MuiOtpInput disabled />
```

### `onComplete`

- Type: `(value: string) => void`
- Default: `undefined`

Gets called once every input is filled, and on the first render when the value is already complete.

```tsx
const handleComplete = (value) => {
  /**
  value: "ABCD"
  **/
}

<MuiOtpInput length={4} onComplete={handleComplete} />
```

### `onBlur`

- Type: `(value: string, isCompleted: boolean) => void`
- Default: `undefined`

Gets called once the focus leaves the whole component, not at each input.

```tsx
<MuiOtpInput onBlur={() => console.log('no input of the component is focused')} />
```

### `autoFocus`

- Type: `boolean`
- Default: `false`

Choose to auto focus the first input.

```tsx
<MuiOtpInput autoFocus />
```

### `validateChar`

- Type: `(character: string, index: number) => boolean`
- Default: `undefined`

Validates each character that is typed, pasted or filled by the browser. A refused character is not displayed.

```tsx
const validateChar = (character, index) => {
  return /\d/.test(character)
}

<MuiOtpInput length={4} validateChar={validateChar} />
```

### `slots`, `slotProps`, `classes`

See [Customization](https://viclafouch.github.io/mui-otp-input/docs/css.md).

---

## Customization

`MuiOtpInput` follows the conventions of [the MUI components](https://mui.com/material-ui/customization/overriding-component-structure/): the same `slots`, `slotProps`, `classes`, `sx` and theme keys.

### Slots

| Slot | Element | `slotProps` | `slots` | Class | Theme |
| --- | --- | --- | --- | --- | --- |
| `root` | The root element, a [Box](https://mui.com/material-ui/api/box/) | | | `.MuiOtpInput-root` | yes |
| `textField` | Each input, a [TextField](https://mui.com/material-ui/api/text-field/) | yes | yes | `.MuiOtpInput-textField` | yes |
| `separator` | What separates two [groups](https://viclafouch.github.io/mui-otp-input/docs/api-reference.md#groups) | yes |  | `.MuiOtpInput-separator` | yes |

One more class marks a state:

- `.Mui-disabled`: The root element, when the component is disabled.

### `slotProps`

The props of a slot, as an object or as a function. The function receives the `ownerState`: the props of the component and its state. `textField` also receives the `index` of the input.

```jsx
<MuiOtpInput
  slotProps={{
    textField: ({ index, length }) => ({
      placeholder: '-',
      slotProps: {
        htmlInput: { inputMode: 'numeric', 'aria-label': `Chiffre ${index + 1} sur ${length}` }
      }
    })
  }}
/>
```

### `slots`

A component that replaces the one of a slot. It receives the props of the slot and its `ownerState`.

### Classes

Target a class name, or take it from the exported `otpInputClasses`:

```jsx
import { styled } from '@mui/material/styles'
import { MuiOtpInput, otpInputClasses } from 'mui-one-time-password-input'

const StyledMuiOtpInput = styled(MuiOtpInput)({
  [`& .${otpInputClasses.textField}`]: {
    opacity: 0.8
  }
})
```

To add your own classes to the slots, with Tailwind CSS for example, use the `classes` prop:

```jsx
<MuiOtpInput classes={{ root: 'my-root', textField: 'my-class' }} />
```

### Theme

The theme customizes every `MuiOtpInput` of your app, as it does [any MUI component](https://mui.com/material-ui/customization/theme-components/).

```jsx
import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  components: {
    MuiOtpInput: {
      defaultProps: { length: 6 },
      styleOverrides: {
        root: {
          maxWidth: 400,
          variants: [{ props: { disabled: true }, style: { opacity: 0.5 } }]
        },
        separator: { fontWeight: 700 }
      }
    }
  }
})
```

In TypeScript, declare the component once in your app, as [MUI does for a custom component](https://mui.com/material-ui/customization/creating-themed-components/#typescript):

```ts
import type { ComponentsOverrides, Theme } from '@mui/material/styles'
import type { MuiOtpInputProps } from 'mui-one-time-password-input'

declare module '@mui/material/styles' {
  interface ComponentNameToClassKey {
    MuiOtpInput: 'root' | 'textField' | 'separator'
  }

  interface ComponentsPropsList {
    MuiOtpInput: Partial<MuiOtpInputProps>
  }

  interface Components {
    MuiOtpInput?: {
      defaultProps?: ComponentsPropsList['MuiOtpInput']
      styleOverrides?: ComponentsOverrides<Omit<Theme, 'components'>>['MuiOtpInput']
    }
  }
}
```

---

## Box inheritance

`MuiOtpInput` also accepts the props of the MUI [Box](https://mui.com/material-ui/api/box/), except `children`.

#### Example

```jsx
<MuiOtpInput sx={{ gap: 5 }} />
```

---

## Playground

Need to play around with **MuiOtpInput** in a live environment before deciding if it's the right fit? No problem.

[![Open in CodeSandbox](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/s/mui-one-time-password-input-pukd5t?theme=dark)

---

## React Hook Form

`MuiOtpInput` in a form of [React Hook Form](https://react-hook-form.com/):

```tsx
import React from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import FormHelperText from '@mui/material/FormHelperText'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { Controller, useForm } from 'react-hook-form'

const App = () => {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      otp: ''
    }
  })

  const onSubmit = (data) => {
    alert(JSON.stringify(data))
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="otp"
        control={control}
        rules={{ validate: (value) => value.length === 6 }}
        render={({ field, fieldState }) => (
          <Box>
            <MuiOtpInput sx={{ gap: 1 }} {...field} length={6} />
            {fieldState.invalid ? (
              <FormHelperText error>OTP invalid</FormHelperText>
            ) : null}
          </Box>
        )}
      />
      <div>
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Submit
        </Button>
      </div>
    </form>
  )
}
```
[![Edit on CodeSandbox](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/s/react-hook-form-with-mui-one-time-password-input-651h4g?theme=dark)

---

## TypeScript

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
