---
sidebar_position: 2
---

# API Reference

This article discusses the API and props of **MuiOtpInput**. Props are defined within `MuiOtpInputProps`.

## `value`

- Type: `string` | `undefined`
- Default: `''`

```tsx
<MuiOtpInput />
<MuiOtpInput value="A3B7" />
```

## `onChange`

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

## `length`

- Type: `number`
- Default: `4`

Choose the number of inputs to display, it also represents the length of the final value.

```tsx
<MuiOtpInput length={6} />
```


## `groups`

- Type: `number[]`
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

## `separator`

- Type: `React.ReactNode`
- Default: `'-'`

What to display between two [groups](#groups).

```tsx
<MuiOtpInput groups={[3, 3]} separator="·" />
```

## `disabled`

- Type: `boolean`
- Default: `false`

Disables every input. To disable some of them, use [`TextFieldsProps`](#textfieldsprops).

```tsx
<MuiOtpInput disabled />
```

## `onComplete`

- Type: `(value: string) => void`
- Default: `undefined`

Gets called once the user has filled all inputs.

```tsx
const handleComplete = (value) => {
  /**
  value: "ABCD"
  **/
}

<MuiOtpInput length={4} onComplete={handleComplete} />
```

## `onBlur`

- Type: `((value: string, isCompleted: boolean) => void) | undefined`
- Default: `undefined`


Unlike the normal type of a `TextField['onBlur']` prop, here it only triggers when no input of the component is focused.

```tsx
<MuiOtpInput onBlur={() => console.log('no input of the component is focused')} />
```


## `autoFocus`

- Type: `boolean`
- Default: `false`

Choose to auto focus the first input.

```tsx
<MuiOtpInput autoFocus />
```


## `validateChar`

- Type: `(value: string, index: number) => boolean`
- Default: `() => true`

A function that validates each character during keyPress / paste events. If a user fills in an invalid character (like a letter instead of a number), it will not be displayed.

```tsx
const validateChar = (value, index) => {
  return /\d/.test(value)
}

<MuiOtpInput length={4} validateChar={validateChar} />
```

## `TextFieldsProps`

While not explicitly documented, the props of the MUI **[TextField](https://mui.com/material-ui/api/text-field/)** component can be used for each `TextField`.

```jsx
<MuiOtpInput TextFieldsProps={{ disabled: true, size: 'small' }} />
```

OR if you want to pass different props depending of the index.

```jsx
<MuiOtpInput TextFieldsProps={(index) => ({ size: 'small', placeholder: String(index) })}  />
```

### Placeholder

```tsx
<MuiOtpInput TextFieldsProps={{ placeholder: '-' }} />
<MuiOtpInput TextFieldsProps={(index) => ({ placeholder: `i-${index}` })} />
```

### Accessible name

Each input is named "Character 1 of 6". Translate it with `slotProps`:

```tsx
<MuiOtpInput
  length={6}
  TextFieldsProps={(index) => ({
    slotProps: {
      htmlInput: { 'aria-label': `Caractère ${index + 1} sur 6`, inputMode: 'numeric' }
    }
  })}
/>
```
