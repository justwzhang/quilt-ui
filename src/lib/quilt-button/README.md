# Quilt Button

`q-button` renders a styled button and projects its content into the button element.

## Import

```ts
import { QuiltButton } from '@justwzhang/quilt-ui';

@Component({
  imports: [QuiltButton],
})
export class App {}
```

## Basic use

```html
<q-button severity="primary" (click)="save()">Save</q-button>
```

The click handler is attached to the native button through Angular's event binding.

## Examples

### Variants

```html
<q-button variant="default" severity="primary">Default</q-button>
<q-button variant="outlined" severity="primary">Outlined</q-button>
<q-button variant="text" severity="primary">Text</q-button>
```

### Severities

```html
<q-button severity="primary">Primary</q-button>
<q-button severity="secondary">Secondary</q-button>
<q-button severity="success">Success</q-button>
<q-button severity="info">Info</q-button>
<q-button severity="warning">Warning</q-button>
<q-button severity="help">Help</q-button>
<q-button severity="danger">Danger</q-button>
<q-button severity="contrast">Contrast</q-button>
<q-button severity="slate">Slate</q-button>
```

### Disabled and rounded

```html
<q-button severity="primary" [disabled]="true">Disabled</q-button>
<q-button severity="primary" [rounded]="true">Rounded</q-button>
```

To remove the radius, apply `rounded-none` to the component host:

```html
<q-button severity="primary" class="rounded-none">Square corners</q-button>
```

## Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'outlined' \| 'text'` | `'default'` | Controls the button's visual treatment. |
| `severity` | `'primary' \| 'secondary' \| 'success' \| 'info' \| 'warning' \| 'help' \| 'danger' \| 'contrast' \| 'custom' \| 'slate'` | `'secondary'` | Controls the button color tokens. |
| `disabled` | `boolean` | `false` | Disables the native button. |
| `rounded` | `boolean` | `false` | Applies the pill-shaped radius. |

## Custom severity

The `custom` severity consumes CSS custom properties:

```css
:root {
  --q-button-custom-default-background: #123456;
  --q-button-custom-default-hover: #0d2740;
  --q-button-custom-default-text: white;
  --q-button-custom-outline-background: #123456;
  --q-button-custom-outline-hover: #dbeafe;
  --q-button-custom-outline-text: #123456;
}
```

```html
<q-button severity="custom" variant="outlined">Custom</q-button>
```

## Projected content

Any projected content is rendered inside the native button:

```html
<q-button severity="primary">
  <span aria-hidden="true">+</span>
  Add item
</q-button>
```
