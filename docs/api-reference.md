> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-otp-input/llms.txt

# API Reference

> Every prop of MuiOtpInput, with its type, its default and an example.

The props are defined within `MuiOtpInputProps`.

## `value`

- Type: `string`
- Default: `undefined`: the component keeps its own value

Start a controlled value at `''`, not at `undefined`.

```tsx
<MuiOtpInput />
<MuiOtpInput value="A3B7" />
```

## `defaultValue`

- Type: `string`
- Default: `''`

The first value of a component that keeps its own value, without [`value`](#value).

```tsx
<MuiOtpInput name="code" defaultValue="12" />
```

## `name`

- Type: `string`
- Default: `undefined`

The name under which the form receives the whole code.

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

Disables every input. To disable some of them, use [`slotProps.textField`](https://viclafouch.github.io/mui-otp-input/docs/css.md#slotprops).

```tsx
<MuiOtpInput disabled />
```

## `onComplete`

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

## `onBlur`

- Type: `(value: string, isCompleted: boolean) => void`
- Default: `undefined`

Gets called once the focus leaves the whole component, not at each input.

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

- Type: `(character: string, index: number) => boolean`
- Default: `undefined`

Validates each character that is typed, pasted or filled by the browser. A refused character is not displayed.

```tsx
const validateChar = (character, index) => {
  return /\d/.test(character)
}

<MuiOtpInput length={4} validateChar={validateChar} />
```

## `slots`, `slotProps`, `classes`

See [Customization](https://viclafouch.github.io/mui-otp-input/docs/css.md).
