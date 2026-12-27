# Quilt Select

`q-select` is a form-compatible select with an anchored overlay menu.

## Import

```ts
import { QuiltSelect, QuiltSelectOption } from '@justwzhang/quilt-ui';

@Component({
  imports: [QuiltSelect],
})
export class App {}
```

## Option type

```ts
export interface QuiltSelectOption {
  label: string;
  value: string;
}
```

## Basic use

```ts
readonly options: QuiltSelectOption[] = [
  { label: 'Alpha', value: 'alpha' },
  { label: 'Beta', value: 'beta' },
];
```

```html
<q-select
  [options]="options"
  [placeholder]="'Choose an option'"
/>
```

The selected value is the option's `value`, while `label` is displayed in the trigger and default option rows.

## Multiple selection

Set `multiple` to use an array of option values:

```ts
selected: string[] = [];
```

```html
<q-select
  [options]="options"
  [multiple]="true"
  [(ngModel)]="selected"
/>
```

Selecting an option appends its value to the array. Clicking an already selected option removes it. The menu remains open while options are toggled.

When multiple values are selected, the trigger displays the first selected label and a count:

```text
Alpha (+2 more)
```

No count suffix is displayed when one value is selected.

## Chips

Set `chips` to render every selected option as a chip in the trigger:

```html
<q-select
  [options]="options"
  [multiple]="true"
  [chips]="true"
/>
```

The default chip contains the option label and a remove button. Clicking the remove button removes that value without opening or closing the menu.

### Custom chip template

Provide a named `#chip` template to customize the chip content:

```html
<q-select
  [options]="options"
  [multiple]="true"
  [chips]="true"
>
  <ng-template #chip let-chip="chip">
    <span>{{ chip.label }} ({{ chip.value }})</span>
  </ng-template>
</q-select>
```

The template outlet context key is `chip`. Use `let-chip="chip"` to bind it to a local name.

The component still owns the chip wrapper and remove button, so the remove behavior remains consistent.

## Form integration

`q-select` implements `ControlValueAccessor`, so it can be used with Angular forms.

### `ngModel`

```ts
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule, QuiltSelect],
})
export class App {
  selected: string | undefined;
}
```

```html
<q-select
  [options]="options"
  [(ngModel)]="selected"
/>
```

### Signal forms

```html
<q-select
  [options]="options"
  [formField]="myForm.name"
/>
```

The component displays its invalid state when the injected signal form field is dirty and has errors.

## Filtering

Filtering is disabled by default. Enable it with `filtered`, and select the option field to search with `filterBy`.

```html
<q-select
  [options]="options"
  [filtered]="true"
  [filterBy]="'label'"
/>
```

`filterBy` defaults to `label`. Filtering is case-insensitive and uses a substring match.

## Clear button

```html
<q-select
  [options]="options"
  [showClear]="true"
/>
```

The clear button appears only when a value is selected. It clears the model and marks the control touched.

## Custom option templates

The component provides two named templates:

- `#item` receives the current option as `item`.
- `#selectedItem` receives the selected option as `selectedItem`.

The component owns the `.q-select-option` button and applies the existing option CSS to it.

```html
<q-select [options]="options" [showClear]="true">
  <ng-template #item let-option="item">
    <span>{{ option.label }}</span>
    <small>({{ option.value }})</small>
  </ng-template>

  <ng-template #selectedItem let-selected="selectedItem">
    @if (selected) {
      <span>Selected: {{ selected.label }}</span>
    }
  </ng-template>
</q-select>
```

The template outlet context keys are `item` and `selectedItem`. Use `let-option="item"` and `let-selected="selectedItem"` to bind them to local names.

If `#item` is not provided, the component renders `option.label`. `#selectedItem` is optional.

## Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `QuiltSelectOption[]` | `[]` | Options shown in the menu. |
| `placeholder` | `string \| undefined` | `undefined` | Text shown when no option is selected. |
| `filtered` | `boolean \| undefined` | `undefined` | Enables the search input. |
| `filterBy` | `string \| undefined` | `undefined` | Option field used for filtering; falls back to `label`. |
| `showClear` | `boolean \| undefined` | `undefined` | Shows the clear button when a value is selected. |
| `multiple` | `boolean` | `false` | Stores selected values as an array and toggles options without closing the menu. |
| `chips` | `boolean` | `false` | Displays all selected values as chips in the trigger. Requires `multiple`. |
| `disabled` | inherited | `false` | Disables the select trigger. |
| `readonly` | inherited | `false` | Disables interaction. |
| `required` | inherited | `undefined` | Marks the control required. |

## Behavior

- The menu opens below the trigger and flips above when there is less room below.
- The menu uses `q-overlay` and is anchored to the select wrapper.
- The menu's scroll area is `.q-select-menu`; the overlay itself does not scroll.
- Selecting an option closes the menu and clears the filter text.
- In multiple mode, selecting an option toggles it in the value array and keeps the menu open.
- In multiple mode, clearing sets the value to an empty array.
- In chips mode, chip removal updates the value array without toggling the menu.
- Closing the menu clears the filter text.
- Clearing a selection clears the filter text and marks the control touched.

## Styling

The select uses the global form width and radius variables:

- `--default-form-width`
- `--border-radius-md`
- `--q-select-menu-max-height`
- `--default-padding-tb`
- `--default-padding-lr`
- `--color-gray-200`
- `--color-gray-500`
- `--color-gray-700`

Apply `class="rounded-none"` to the `q-select` host to remove the trigger radius.
