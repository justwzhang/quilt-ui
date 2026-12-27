# Quilt Input Group

`q-input-group` joins form controls and buttons into one continuous rounded control. `q-input-group-extra` provides a styled addon for labels, icons, prefixes, suffixes, or other projected content.

## Import

```ts
import {
  QuiltInputGroup,
  QuiltInputGroupExtra,
} from '@justwzhang/quilt-ui';

@Component({
  imports: [QuiltInputGroup, QuiltInputGroupExtra],
})
export class App {}
```

## Text input with an extra

```html
<q-input-group>
  <q-input-group-extra>https://</q-input-group-extra>
  <input qTextInput type="text" placeholder="example.com" />
</q-input-group>
```

The group removes individual radii and margins from direct children, then restores the outer radius on the first and last elements.

## Select with a button

```html
<q-input-group>
  <q-select [options]="options" placeholder="Choose" />
  <q-button severity="primary">Submit</q-button>
</q-input-group>
```

The select fills the available width, while the button keeps its intrinsic width.

## Extra containing a button

```html
<q-input-group>
  <input qTextInput type="text" placeholder="Search" />
  <q-input-group-extra>
    <q-button severity="primary">Search</q-button>
  </q-input-group-extra>
</q-input-group>
```

The extra removes its own padding when it contains a `q-button`, allowing the button to fill the addon.

## Multiple extras

```html
<q-input-group>
  <q-input-group-extra>$</q-input-group-extra>
  <input qTextInput type="number" />
  <q-input-group-extra>.00</q-input-group-extra>
</q-input-group>
```

## Supported direct children

The group styling is designed for:

- Native `input[qTextInput]`
- `q-select`
- `q-button`
- `q-input-group-extra`

Form components should be direct children of `q-input-group`. Wrapping them in additional elements can prevent the group selectors from joining their borders and radii.

## Behavior

- The group is an inline flex row whose width is determined by its children.
- Text inputs and selects grow to fill available space.
- Buttons and extras keep their intrinsic width.
- Adjacent elements overlap by one pixel to avoid double borders.
- Focused components receive a higher stacking level.
- The first and last elements receive the outer radius.
- Logical CSS properties preserve RTL behavior.

## Styling

The group uses:

- `--border-radius-md`
- `--default-padding-tb`
- `--default-padding-lr`
- `--color-gray-100`
- `--color-gray-300`
- `--color-gray-700`
