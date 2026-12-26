# Quilt Text Input

`qTextInput` is an attribute directive for styling and form-binding a native `<input type="text">`.

## Import

```ts
import { QuiltTextInput } from '@justwzhang/quilt-ui';

@Component({
  imports: [QuiltTextInput],
})
export class App {}
```

## Basic use

```html
<input qTextInput type="text" [placeholder]="'Your name'" />
```

The directive adds the `q-inputtext` class and writes the native input attributes from its inputs.

## Standalone value

Use the `value` input for a controlled standalone value:

```html
<input
  qTextInput
  type="text"
  [value]="name"
  (input)="name = $any($event.target).value"
/>
```

When `value` is absent, the directive uses its `modelValue()` and finally falls back to an empty string.

## `ngModel`

```ts
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule, QuiltTextInput],
})
export class App {
  name = '';
}
```

```html
<input qTextInput type="text" [(ngModel)]="name" />
```

## Signal forms

The directive implements `ControlValueAccessor` and supports Angular signal form fields:

```html
<input qTextInput type="text" [formField]="myForm.name" />
```

It computes invalid, required, readonly, and disabled ARIA attributes from the injected form field.

When signal forms are used, the schema's `readonly` state drives the input's disabled behavior. For example, if the schema marks a field as readonly, `qTextInput` applies the disabled state and the `q-disabled` class, preventing interaction even if the component's `disabled` input is not set.

## Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| undefined` | `undefined` | Explicit standalone value; takes precedence over `modelValue()`. |
| `placeholder` | `string \| undefined` | `undefined` | Native placeholder. |
| `maxlength` | `number \| undefined` | `undefined` | Native maximum length. |
| `minlength` | `number \| undefined` | `undefined` | Native minimum length. |
| `pattern` | `string \| undefined` | `undefined` | Native validation pattern. |
| `autocomplete` | `string \| undefined` | `undefined` | Native autocomplete hint. |
| `spellcheck` | `string \| undefined` | `undefined` | Native spellcheck setting. |
| `inputmode` | `string \| undefined` | `undefined` | Native virtual keyboard hint. |
| `autocapitalize` | `string \| undefined` | `undefined` | Native capitalization hint. |
| `title` | `string \| undefined` | `undefined` | Native tooltip title. |
| `ariaLabel` | `string \| undefined` | `undefined` | Accessible label. |
| `ariaDescribedBy` | `string \| undefined` | `undefined` | Accessible description element IDs. |
| `required` | `boolean \| undefined` | `undefined` | Native required state. |
| `disabled` | `boolean \| undefined` | `undefined` | Disables the input. |
| `readonly` | `boolean \| undefined` | `undefined` | Participates in the directive's disabled state. With signal forms, schema `readonly` drives this behavior. |
| `id` | `string \| undefined` | `undefined` | Native element ID. |
| `name` | `string \| undefined` | `undefined` | Native form field name. |

## States

The directive adds classes to the native input:

- `q-inputtext` — base input styling
- `q-disabled` — disabled or readonly state
- `q-invalid` — signal form field has errors

It also writes:

- `aria-invalid`
- `aria-required`
- `aria-readonly`
- `aria-disabled`

## Styling

The directive uses:

- `--default-form-width`
- `--default-padding-tb`
- `--default-padding-lr`
- `--border-radius-md`
- `--color-gray-*`
- `--color-primary-*`
- `--color-red-*`
