# Quilt Float Label

`q-float-label` positions a projected label over a form control and floats it when the control is focused or populated.

## Import

```ts
import { QuiltFloatLabel } from '@justwzhang/quilt-ui';

@Component({
  imports: [QuiltFloatLabel],
})
export class App {}
```

## Over variant

The default `over` variant moves the label above the control's top line:

```html
<q-float-label variant="over">
  <input qTextInput id="name" type="text" />
  <label for="name">Name</label>
</q-float-label>
```

## On variant

The `on` variant moves the label onto the control's top border:

```html
<q-float-label variant="on">
  <input qTextInput id="email" type="email" />
  <label for="email">Email</label>
</q-float-label>
```

## Select

The component also supports `q-select`:

```html
<q-float-label variant="over">
  <q-select
    [options]="options"
    [placeholder]="'Choose'"
  />
  <label>Choice</label>
</q-float-label>
```

The label floats while the select is focused or has a selected value.

## Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'on' \| 'over'` | `'over'` | Controls whether the label sits on the border or above the control. |

## Behavior

- The label starts vertically centered in the control.
- Focus floats the label.
- A populated `qTextInput` floats the label.
- A selected `q-select` floats the label.
- `over` uses a label that moves above the control's top line.
- `on` uses a label with a background and padding that overlaps the top border.

## Projected structure

The form control should be projected before the label:

```html
<q-float-label>
  <input qTextInput />
  <label>Label</label>
</q-float-label>
```

The component projects arbitrary content and applies its state using CSS `:has()`.
