# Quilt Textarea

`qTextarea` is an attribute directive for native `<textarea>` elements.

## Import

```ts
import { QuiltTextarea } from '@justwzhang/quilt-ui';

@Component({
  imports: [QuiltTextarea],
})
export class App {}
```

## Basic use

```html
<textarea qTextarea placeholder="Write a message"></textarea>
```

## Auto resize

```html
<textarea qTextarea [autoResize]="true"></textarea>
```

Auto-resize sets the height from the textarea scroll height and disables manual resizing.

## Disable resize

Manual resizing is disabled by default.

```html
<textarea qTextarea [disableResize]="false"></textarea>
```

Setting `disableResize` to `false` restores the native resize handle.

## Form integration

```html
<textarea qTextarea [(ngModel)]="message"></textarea>
```

The directive implements `ControlValueAccessor` and supports signal form fields.

## Float label

```html
<q-float-label variant="over">
  <textarea qTextarea id="message"></textarea>
  <label for="message">Message</label>
</q-float-label>
```

The float-label component recognizes `.q-textarea`, `.q-filled`, and `:focus`.

## States

```html
<textarea qTextarea [disabled]="true"></textarea>
<textarea qTextarea [readonly]="true"></textarea>
```

The directive adds `q-disabled` for disabled or readonly state and `q-invalid` for signal-form errors.

## Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| undefined` | `undefined` | Explicit standalone value. |
| `placeholder` | `string \| undefined` | `undefined` | Native placeholder. |
| `maxlength` | `number \| undefined` | `undefined` | Native maximum length. |
| `minlength` | `number \| undefined` | `undefined` | Native minimum length. |
| `rows` | `number \| undefined` | `undefined` | Native row count. |
| `cols` | `number \| undefined` | `undefined` | Native column count. |
| `wrap` | `'hard' \| 'soft' \| 'off' \| undefined` | `undefined` | Native wrapping mode. |
| `autocomplete` | `string \| undefined` | `undefined` | Native autocomplete hint. |
| `spellcheck` | `boolean \| undefined` | `undefined` | Native spellcheck state. |
| `autoResize` | `boolean` | `false` | Resizes to content height. |
| `disableResize` | `boolean` | `true` | Disables the native resize handle. |
| `disabled` | inherited | `false` | Disables the textarea. |
| `readonly` | inherited | `false` | Participates in disabled behavior. |
