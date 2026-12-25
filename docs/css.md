> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-otp-input/llms.txt

# Customization

> Style MuiOtpInput and replace its parts with slots, slotProps, classes and the MUI theme.

`MuiOtpInput` follows the conventions of [the MUI components](https://mui.com/material-ui/customization/overriding-component-structure/): the same `slots`, `slotProps`, `classes`, `sx` and theme keys.

## Slots

| Slot | Element | `slotProps` | `slots` | Class | Theme |
| --- | --- | --- | --- | --- | --- |
| `root` | The root element, a [Box](https://mui.com/material-ui/api/box/) | | | `.MuiOtpInput-root` | yes |
| `textField` | Each input, a [TextField](https://mui.com/material-ui/api/text-field/) | yes | yes | `.MuiOtpInput-textField` | yes |
| `separator` | What separates two [groups](https://viclafouch.github.io/mui-otp-input/docs/api-reference.md#groups) | yes |  | `.MuiOtpInput-separator` | yes |

One more class marks a state:

- `.Mui-disabled`: The root element, when the component is disabled.

## `slotProps`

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

## `slots`

A component that replaces the one of a slot. It receives the props of the slot and its `ownerState`.

## Classes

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

## Theme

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
