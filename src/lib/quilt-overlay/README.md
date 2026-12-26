# Quilt Overlay

`q-overlay` renders content in either an anchored overlay or a full-screen modal layer.

## Import

```ts
import { QuiltOverlay } from '@justwzhang/quilt-ui';

@Component({
  imports: [QuiltOverlay],
})
export class App {}
```

## Anchored overlay

Place `q-overlay` inside a positioned wrapper. The wrapper should use `position: relative`.

```html
<div class="position-relative">
  <button (click)="overlayVisible = !overlayVisible">
    Toggle
  </button>

  <q-overlay
    [visible]="overlayVisible"
    (visibleChange)="overlayVisible = $event"
    [mode]="'overlay'"
  >
    <div>Overlay content</div>
  </q-overlay>
</div>
```

The overlay root is absolute and uses the wrapper's width. It opens below the wrapper and flips above when there is less room below.

The overlay component does not scroll its content. Give the projected content or a parent element a configured width and height, then handle scrolling there.

## Modal overlay

```html
<q-overlay
  [visible]="modalVisible"
  (visibleChange)="modalVisible = $event"
  [mode]="'modal'"
  [responsive]="{ direction: 'center' }"
>
  <div class="modal-content">
    <h2>Modal title</h2>
    <p>Modal content</p>
  </div>
</q-overlay>
```

Modal mode uses a fixed full-screen backdrop. Clicking outside the content closes it, and Escape closes it when `hideOnEscape` is enabled.

## Two-way visibility

`visible` is a model input:

```html
<q-overlay [(visible)]="visible">
  Content
</q-overlay>
```

You can also control it with `[visible]` and `(visibleChange)`.

## Responsive modal behavior

If `responsive.breakpoint` is set, the overlay becomes modal when the viewport matches the breakpoint:

```html
<q-overlay
  [(visible)]="visible"
  [responsive]="{
    breakpoint: '768px',
    direction: 'bottom'
  }"
>
  Content
</q-overlay>
```

The `direction` controls modal alignment:

- `center`
- `top`, `top-start`, `top-end`
- `bottom`, `bottom-start`, `bottom-end`
- `left`, `left-start`, `left-end`
- `right`, `right-start`, `right-end`

## Options object

You can pass all behavior through `options`:

```html
<q-overlay
  [(visible)]="visible"
  [options]="overlayOptions"
>
  Content
</q-overlay>
```

```ts
import { QuiltOverlayOptions } from '@justwzhang/quilt-ui';

readonly overlayOptions: QuiltOverlayOptions = {
  mode: 'overlay',
  autoZIndex: true,
  baseZIndex: 100,
  hideOnEscape: true,
  styleClass: 'my-overlay',
  contentStyle: {
    width: '320px',
    maxHeight: '400px',
  },
};
```

Direct inputs take precedence over matching `options` fields.

## Events

The component exposes show/hide outputs:

```html
<q-overlay
  [(visible)]="visible"
  (onBeforeShow)="beforeShow($event)"
  (onShow)="shown($event)"
  (onBeforeHide)="beforeHide($event)"
  (onHide)="hidden($event)"
>
  Content
</q-overlay>
```

Each event contains:

```ts
interface QuiltOverlayShowEvent {
  overlay?: HTMLElement;
  target?: HTMLElement;
  mode?: 'modal' | 'overlay';
}
```

Hide events use the same shape through `QuiltOverlayHideEvent`.

The `options` object can also provide `onBeforeShow`, `onShow`, `onBeforeHide`, and `onHide` callbacks.

## Custom outside listener

`listener` can decide whether an outside, resize, or keyboard event closes the overlay:

```ts
readonly listener = (event: Event, options: {
  type: 'scroll' | 'outside' | 'resize' | 'keydown';
  mode: 'modal' | 'overlay';
  valid: boolean;
}) => {
  return options.valid && options.type !== 'resize';
};
```

```html
<q-overlay [(visible)]="visible" [listener]="listener">
  Content
</q-overlay>
```

## Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `visible` | `boolean` | `false` | Controls visibility and supports two-way binding. |
| `mode` | `'modal' \| 'overlay'` | `undefined` | Forces modal or anchored overlay behavior. |
| `target` | `HTMLElement \| string \| undefined` | `undefined` | Element or selector used as the outside-click target. |
| `appendTo` | `'body' \| HTMLElement \| undefined` | `undefined` | Declared append target. Current implementation does not relocate the root. |
| `options` | `QuiltOverlayOptions \| undefined` | `undefined` | Shared behavior and style configuration. |
| `responsive` | `QuiltOverlayResponsiveOptions \| undefined` | `undefined` | Modal breakpoint and alignment configuration. |
| `listener` | `QuiltOverlayListener \| undefined` | `undefined` | Custom event-close decision function. |
| `autoZIndex` | `boolean \| undefined` | `true` | Automatically assigns a z-index. |
| `baseZIndex` | `number \| undefined` | `0` | Adds a base value to the automatic z-index. |
| `hideOnEscape` | `boolean \| undefined` | `true` | Closes on Escape. |

## Methods

The component exposes:

- `show()` — opens the overlay
- `hide()` — closes it
- `toggle()` — toggles visibility

## Styling

The overlay applies:

- `.q-overlay-host`
- `.q-overlay-root`
- `.q-overlay-content`
- `.q-overlay-modal` in modal mode
- `.q-overlay-{direction}` for modal alignment
- `.up` when the anchored overlay flips above

The content animation fades in and scales from `0.85` to `1`.

## Current limitations

- `appendTo` is present in the public API but is not used to relocate the overlay DOM.
- `contentStyleClass` is declared in `QuiltOverlayResponsiveOptions` and `QuiltOverlayOptions`, but the component currently does not apply it.
- The overlay component does not own scrolling. Configure height and width on the projected content or its parent.
