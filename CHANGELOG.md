# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0]

### Added

- 58 components ported from the Vue 3 implementation, all written in TypeScript
  and exported from the package root (`SButton`, `SInput`, `STable`, …).
- A public API entry point (`src/index.ts`) with named exports and the
  prop types of every component.
- A library build (`pnpm build`) that emits an ES module bundle, a CommonJS
  bundle, the type declarations (an ESM and a CommonJS flavour) and a single
  ready to use stylesheet.
- `showMessage` and `showNotification` imperative helpers that render through
  React instead of interpolating user content into HTML.
- A Vitest + Testing Library test suite covering every component family.
- GitHub Actions workflows for CI and for publishing to npm.

### Changed

- The duplicated component implementations were removed — there is now exactly
  one canonical component per family (`SFormItem`, `SMenuItem`,
  `SCheckboxGroup`, `SRadioGroup`, `STabsItem`, `SBreadcrumbItem`,
  `SDropdownItem`, `SStepsItem`).
- The library standardises on the React conventions: `value` + `onChange`.
  `modelValue` is accepted as an alias on `SCheckboxGroup`, `SRadioGroup` and
  `STabs` for parity with the Vue implementation.
- The component styles live in `src/theme` only — the duplicated local
  stylesheets were deleted so that every component has a single source of
  truth.
- The menu highlight now follows the selection (the Vue 3 implementation
  freezes it on `defaultActive`).

### Changed

- The API of `SUpload`, `STree`, `SPagination`, `SSelect` and `SButton` was
  aligned with the Vue 3 and the Vue 2 implementations, so that the three
  frameworks offer the same surface:
  - `SUpload` reports the accepted files as a `File[]`, reports the rejected
    files and the limit when the limit is exceeded, and reports the url and
    the index of a removed file.
  - `STree` reports the node and whether it is checked, checks the
    descendants with their parent, and reports the toggle and the changed
    keys. The expanded and the checked keys can be controlled.
  - `SPagination` renamed `onPageSizeChange` to `onSizeChange`.
  - `SSelect` reports the focus and the blur.
  - `SButton` no longer offers the size `'medium'`, which no stylesheet or
    token uses.

### Fixed

- The controlled `expandedKeys` and `checkedKeys` props of `STree` were
  ignored after the first interaction — the internal state and the props
  went on disagreeing.
- The wrapper of `SSelect` had no `tabindex`, so the select could not be
  reached with the keyboard and the focus event could never fire.
- The 41 broken barrel files and the 17 missing ones — `pnpm typecheck` and
  `pnpm build` now pass.
- The icon font url resolved to a non existing path, so no font was emitted
  and every icon was broken in a production build.
- The `@font-face` rule was injected 12 times into the built stylesheet, it is
  now emitted once.
- `SButton` ignores its `loading` prop — the spinner is now rendered and the
  button is disabled while loading.
- `SBadge` dropped the `sw-badge-${type}` and `sw-badge-dot` classes.
- `STabs` never rendered the panel content — the active panel is now rendered
  inside `.sw-tabs__body`.
- `SSelect` never notified `onVisibleChange` when the dropdown was toggled
  and `onClear` did not clear the value.
- `SInput` did not clear its value and had no `before` / `after` / `searchBtn`
  slots.
- `SDialog` ignored `appendToBody` and had no `headerBefore` / `headerAfter` /
  `footer` slots.
- `SBreadcrumb` ignored the `separator` prop.
- `SMessage` and `SNotification` restarted their timer whenever the `onClose`
  callback identity changed, so the toast could never auto dismiss.
- `SBackTop` always listened on `document` — the `target` prop is honoured.
- `STextarea` used `maxLength` instead of the Vue `maxlength` prop (both are
  accepted now).
- `SCalendar`, `SDatePicker`, `STabs` and the checkbox group ignored a change
  of their `value` prop.
- `SCountDown` did not expose `start` / `stop` / `reset`.
- The slider could not be dragged, the tree checkbox was a literal `☐` glyph,
  the upload component ignored its `limit` and leaked its object URLs, the
  pagination produced a `NaN` page and had no page size selector.
