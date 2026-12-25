---
sidebar_position: 5
---

# CSS

Like any component, if you want to override a component's styles using custom classes, you can use the `className` prop.

```jsx
<MuiOtpInput className="my-class-name" />
```

Then, you can use the different global class names (see below) to target an element of `MuiOtpInput`.

| 	Global class                            | Description                                                                                                                   |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `.MuiOtpInput-Box`                        | 	Styles applied to the root element.                                                                                                                   |
| `.MuiOtpInput-TextField`                        | 	Styles applied to each [TextField](https://mui.com/material-ui/api/text-field/) component.                                                                                                                   |
| `.MuiOtpInput-TextField-{n}` | Styles applied to a specific [TextField](https://mui.com/material-ui/api/text-field/) component: `.MuiOtpInput-TextField-3` targets the third one. |
| `.MuiOtpInput-Separator` | Styles applied to the separator between two [groups](/docs/api-reference/#groups). |

For example: target the `.MuiOtpInput-TextField` global class name to customize all TextFields.

## Example with styled-component / emotion

```jsx
import { styled } from 'styled-components' // or emotion
import { MuiOtpInput } from 'mui-one-time-password-input'

const MuiOtpInputStyled = styled(MuiOtpInput)`
  display: flex;
  gap: 30px;
  max-width: 650px;
  margin-inline: auto;
`

function MyComponent() {
  return <MuiOtpInputStyled />
}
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
        root: { gap: 8 },
        separator: { fontWeight: 700 }
      }
    }
  }
})
```

In TypeScript, declare the component once in your app, as [MUI does for a custom component](https://mui.com/material-ui/customization/creating-themed-components/#typescript):

```ts
import type { ComponentsOverrides, ComponentsVariants, Theme } from '@mui/material/styles'
import type { MuiOtpInputProps } from 'mui-one-time-password-input'

declare module '@mui/material/styles' {
  interface ComponentNameToClassKey {
    MuiOtpInput: 'root' | 'separator'
  }

  interface ComponentsPropsList {
    MuiOtpInput: Partial<MuiOtpInputProps>
  }

  interface Components {
    MuiOtpInput?: {
      defaultProps?: ComponentsPropsList['MuiOtpInput']
      styleOverrides?: ComponentsOverrides<Theme>['MuiOtpInput']
      variants?: ComponentsVariants['MuiOtpInput']
    }
  }
}
```
