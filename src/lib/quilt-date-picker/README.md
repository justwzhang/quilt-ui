# Quilt Date Picker

`q-date-picker` is a standalone component that provides a date selection UI with a trigger button and an anchored overlay.

## Import

```ts
import { QuiltDatePicker } from '@justwzhang/quilt-ui';

@Component({
  imports: [QuiltDatePicker],
})
export class App {}
```

## Basic use

```html
<q-date-picker></q-date-picker>
```

The trigger shows the selected date in `mm/dd/yyyy` format. Clicking it opens the calendar overlay.

## Form integration

```html
<q-date-picker [(ngModel)]="date"></q-date-picker>
```

The component implements `ControlValueAccessor` and stores the value as a `Date` object.

## Modes

The `mode` input controls what the picker selects and how the trigger displays the value.

### Date mode (default)

The trigger shows `mm/dd/yyyy`. The overlay shows a calendar with a `< Month Year >` header. Clicking the month or year switches to the month/year view to change the visible month/year; selecting a day sets the model to a `Date` object.

### Month mode

```html
<q-date-picker [mode]="'month'"></q-date-picker>
```

The trigger shows `mm/yyyy`. The overlay shows a 3×4 grid of month abbreviations with a year header and `‹ ›` year navigation. Clicking a month sets the model to a `Date` object for that month.

### Year mode

```html
<q-date-picker [mode]="'year"></q-date-picker>
```

The trigger shows `yyyy`. The overlay shows a 2×5 table of years with a 10-year range header and `‹ ›` range navigation. Clicking a year sets the model to a `Date` object for that year.

## Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `'date' \| 'month' \| 'year'` | `'date'` | Selection mode. |
| `showClear` | `boolean` | `false` | Shows a clear button when a value is selected. |
| `disabled` | inherited | `false` | Disables the picker. |
| `readonly` | inherited | `false` | Participates in disabled behavior. |

## States

```html
<q-date-picker [disabled]="true"></q-date-picker>
```

The component adds `q-disabled` for disabled or readonly state and `q-invalid` for signal-form errors.
