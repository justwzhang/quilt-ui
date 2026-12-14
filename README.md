# @justwzhang/quilt-ui

A standalone Angular UI library, built with [Angular CLI](https://github.com/angular/angular-cli) and [ng-packagr](https://github.com/ng-packagr/ng-packagr). Components use **Tailwind CSS** utility classes, and a **SCSS** file provides global padding defaults. Designed to be consumed across multiple projects via `npm link` (for local development) or `npm install` (for published releases).

## Building

```bash
ng build
```

This compiles the library and writes distributable artifacts to `dist/` (FESM bundle, type declarations, the SCSS file, and a `package.json` with `module`/`exports` fields).

For continuous builds during development:

```bash
ng build --watch --configuration development
```

## Using it in another Angular project (npm link)

The link must point at the **`dist/`** folder, not the library root — the root's `package.json` lacks the `module`/`exports` fields that resolve the import.

1. Build the library: `ng build`
2. Register the built package globally:
   ```bash
   cd quilt-ui/dist
   npm link
   ```
3. In your consuming Angular project:
   ```bash
   npm link @justwzhang/quilt-ui
   ```
4. Import components normally:
   ```ts
   import { QuiltButton } from '@justwzhang/quilt-ui';
   ```

Rebuild the library (`ng build`) after changes so the linked `dist/` stays current.

To remove the link: `npm unlink @justwzhang/quilt-ui` in the consumer, and `npm unlink` in `dist/`.

## Tailwind CSS

Components are styled with Tailwind utility classes. The consuming app must have Tailwind set up (e.g. `@tailwindcss/vite` or PostCSS). Because Tailwind scans **source files** to generate CSS, add the library's source to your Tailwind `content` paths so its classes are picked up:

```js
// vite.config.ts (Tailwind v4)
export default {
  tailwindcss: {
    content: ['./src/**/*.ts', '../quilt-ui/src/**/*.ts'],
  },
};
```

The library does not bundle Tailwind itself — it relies on the host app's Tailwind pipeline.

## Global padding defaults (SCSS)

The library ships a SCSS file with uniform padding defaults. Import it in your app's global stylesheet:

```scss
@import '@justwzhang/quilt-ui/styles/quilt-ui.scss';
```

This applies consistent padding to buttons, inputs, and form controls. Override the `$quilt-padding-*` tokens in your own SCSS to change the defaults across the library.

## Publishing (npm install)

Once the library is stable, publish it so projects can install it by version:

```bash
npm publish
```

Then in any project:

```bash
npm install @justwzhang/quilt-ui
```

Import statements are identical to the linked version, so swapping from `npm link` to `npm install` is a one-line change in `package.json`.

## Running unit tests

```bash
ng test
```

## Additional Resources

For more information on using the Angular CLI, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
