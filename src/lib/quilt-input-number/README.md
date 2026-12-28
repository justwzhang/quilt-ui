# Quilt Input Number

`q-input-number` is a form-compatible numeric input with locale formatting, bounds, modes, grouping, and optional stacked buttons.

## Import

```ts
import { QuiltInputNumber } from '@justwzhang/quilt-ui';

@Component({
  imports: [QuiltInputNumber],
})
export class App {}
```

## Integer mode

Integer mode is the default:

```html
<q-input-number
  [min]="0"
  [max]="1000"
  [useGrouping]="true"
/>
```

Grouping is enabled by default, so `1234` displays as `1,234` in an `en-US` locale. Set `[useGrouping]="false"` to display `1234`.

## Decimal mode

```html
<q-input-number
  [mode]="'decimal'"
  [minFractionDigits]="2"
  [maxFractionDigits]="2"
/>
```

Both fraction-digit inputs default to `2`.

## Currency mode

```html
<q-input-number
  [mode]="'currency'"
  [currency]="'EUR'"
  [locale]="'de-DE'"
/>
```

The currency symbol is shown only in currency mode. The `currency` input controls the ISO 4217 currency code.

## Buttons

```html
<q-input-number
  [showButtons]="true"
  [step]="5"
  [min]="0"
  [max]="100"
/>
```

The up and down buttons are stacked on the inline end and increment/decrement by `step`.

## Form integration

The component implements `ControlValueAccessor`.

```html
<q-input-number [(ngModel)]="amount" />
```

It also supports signal form fields:

```html
<q-input-number [formField]="myForm.amount" />
```

The component uses the signal form field for invalid state and inherited disabled/readonly behavior.

## Input group

The component is designed to be a direct child of `q-input-group`:

```html
<q-input-group>
  <q-input-group-extra>$</q-input-group-extra>
  <q-input-number [mode]="'decimal'" />
  <q-button severity="primary">Submit</q-button>
</q-input-group>
```

## Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `locale` | `string \| undefined` | `undefined` | Locale passed to `Intl.NumberFormat`. |
| `mode` | `'integer' \| 'decimal' \| 'currency'` | `'integer'` | Controls integer, decimal, or currency formatting. |
| `currency` | `string` | `'USD'` | ISO 4217 currency code used in currency mode. |
| `useGrouping` | `boolean` | `true` | Enables locale grouping separators. |
| `min` | `number \| undefined` | `undefined` | Minimum allowed value. |
| `max` | `number \| undefined` | `undefined` | Maximum allowed value. |
| `minFractionDigits` | `number` | `2` | Minimum decimal digits in decimal/currency mode. |
| `maxFractionDigits` | `number` | `2` | Maximum decimal digits in decimal/currency mode. |
| `showButtons` | `boolean` | `false` | Shows stacked increment/decrement buttons. |
| `step` | `number` | `1` | Amount changed by each button. |
| `placeholder` | `string \| undefined` | `undefined` | Native placeholder. |
| `disabled` | inherited | `false` | Disables the input and buttons. |
| `readonly` | inherited | `false` | Participates in disabled behavior. |
| `required` | inherited | `undefined` | Marks the input required. |

## Behavior

- The model stores a number.
- The display uses `Intl.NumberFormat`.
- Focus switches to an editable plain numeric string.
- Blur restores locale formatting.
- Integer mode truncates fractional input.
- Bounds are applied to typed and button-adjusted values.
- The input and buttons are disabled when the control is disabled or readonly.
- The component adds `q-invalid` for dirty signal-form fields with errors.
