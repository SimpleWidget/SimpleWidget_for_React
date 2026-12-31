# SimpleWidget for React

[![npm version](https://img.shields.io/npm/v/simplewidget-for-react.svg)](https://www.npmjs.com/package/simplewidget-for-react)
[![license](https://img.shields.io/npm/l/simplewidget-for-react.svg)](./LICENSE)

A cross framework UI component library — this is the **React** implementation of
[SimpleWidget](https://github.com/SimpleWidget). The Vue 3 implementation is the
reference implementation; the React port keeps the same class names, the same
visual language and the same behaviour.

- 58 components, all written in TypeScript with full type declarations
- Zero runtime dependencies — `react` and `react-dom` are peer dependencies
- ES module **and** CommonJS builds, shipped with a single, ready to use stylesheet
- The icon font is bundled with the package, no CDN required

---

## Installation

```bash
# pnpm
pnpm add simplewidget-for-react

# npm
npm install simplewidget-for-react

# yarn
yarn add simplewidget-for-react
```

### Peer dependencies

| Package    | Version    |
| ---------- | ---------- |
| `react`    | `>=17`     |
| `react-dom`| `>=17`     |

---

## Quick start

```tsx
import { useState } from 'react';
import { SButton, SInput } from 'simplewidget-for-react';
import 'simplewidget-for-react/style.css';

export default function App() {
  const [value, setValue] = useState('');

  return (
    <>
      <SInput value={value} onChange={setValue} placeholder="Please enter" clear />
      <SButton type="primary" onClick={() => console.log(value)}>
        Submit
      </SButton>
    </>
  );
}
```

The stylesheet has to be imported once, either from your application entry or
from the component file that needs it:

```ts
import 'simplewidget-for-react/style.css';
```

### Conventions

The library follows the **React** conventions rather than the Vue ones:

| Concern        | React (this library)                     | Vue 3 (reference)      |
| -------------- | ---------------------------------------- | ---------------------- |
| Value          | `value`                                   | `modelValue`           |
| Change         | `onChange(value)`                         | `@change` / `v-model`  |
| Slots          | `children` and dedicated props (`before`, `after`, `footer`, …) | named slots |

`modelValue` is accepted as an **alias** of `value` on `SCheckboxGroup`,
`SRadioGroup` and `STabs` so that code can be migrated from the Vue
implementation without changes.

---

## Components

### Layout

#### SLayout

```tsx
<SLayout direction="vertical">
  <div>row 1</div>
  <div>row 2</div>
</SLayout>
```

| Prop        | Type                                | Default     | Description                     |
| ----------- | ----------------------------------- | ----------- | ------------------------------- |
| `direction` | `'horizontal' \| 'vertical'`         | `'horizontal'` | Layout direction            |

#### SBox

```tsx
<SBox padding={16} margin={8} border radius>content</SBox>
```

| Prop      | Type                | Default | Description            |
| --------- | ------------------- | ------- | ---------------------- |
| `padding` | `string \| number`  | `0`     | Inner padding           |
| `margin`  | `string \| number`  | `0`     | Outer margin            |
| `border`  | `boolean`           | `false` | Draw a border           |
| `radius`  | `boolean`           | `false` | Rounded corners         |

#### SSpace

```tsx
<SSpace size="middle"><span>a</span><span>b</span></SSpace>
```

| Prop        | Type                              | Default        | Description    |
| ----------- | --------------------------------- | -------------- | -------------- |
| `size`      | `'small' \| 'middle' \| 'large'`  | `'middle'`     | Gap size       |
| `direction` | `'horizontal' \| 'vertical'`      | `'horizontal'` | Gap direction  |

#### SDivider

```tsx
<SDivider direction="horizontal" color="#eee" />
```

| Prop        | Type                            | Default        | Description |
| ----------- | ------------------------------- | -------------- | ----------- |
| `direction` | `'horizontal' \| 'vertical'`    | `'horizontal'` | Divider direction |
| `color`     | `string`                        | `'#e0e0e0'`    | Divider color |

---

### Basic

#### SButton

```tsx
<SButton type="primary" loading onClick={() => {}}>Confirm</SButton>
```

| Prop         | Type                                                            | Default   | Description                       |
| ------------ | --------------------------------------------------------------- | --------- | --------------------------------- |
| `type`       | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'text' \| 'default'` | `'default'` | Button type   |
| `size`       | `'large' \| 'middle' \| 'small' \| 'mini'`                        | `'middle'` | Button size                      |
| `disabled`   | `boolean`                                                        | `false`   | Disable the button                |
| `loading`    | `boolean`                                                        | `false`   | Show a spinner, the button is disabled while loading |
| `nativeType` | `'button' \| 'submit' \| 'reset'`                                | `'button'`| Native button type                |
| `onClick`    | `(e: React.MouseEvent) => void`                                 | –         | Click handler                     |

#### SIcon

```tsx
<SIcon name="close" />
```

| Prop   | Type     | Description              |
| ------ | -------- | ------------------------ |
| `name` | `string` | The name of the glyph    |

#### SLink

```tsx
<SLink type="primary" underline="hover" href="https://example.com">link</SLink>
```

| Prop        | Type                                            | Default    | Description |
| ----------- | ----------------------------------------------- | ---------- | ----------- |
| `type`      | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'primary'` | Link colour |
| `underline` | `'always' \| 'hover' \| 'never'`               | `'hover'`  | Underline behaviour |
| `disabled`  | `boolean`                                       | `false`    | Disable the link |
| `href`      | `string`                                        | `''`       | Target url |

#### STag

```tsx
<STag type="success" close onClose={() => {}}>tag</STag>
```

| Prop        | Type                                                              | Default    | Description |
| ----------- | ----------------------------------------------------------------- | ---------- | ----------- |
| `type`      | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'default'` | `'primary'` | Tag type |
| `size`      | `'large' \| 'middle' \| 'small' \| 'mini'`                         | `'middle'` | Tag size |
| `close`     | `boolean`                                                         | `false`    | Show the close icon |
| `round`     | `boolean`                                                         | `false`    | Rounded corners |
| `simple`    | `boolean`                                                         | `false`    | Simple (light) style |
| `block`     | `boolean`                                                         | `false`    | Full width |
| `line`      | `boolean`                                                         | `false`    | Outline style |
| `background`| `string`                                                          | –          | Custom background |
| `color`     | `string`                                                          | –          | Custom text colour |

#### SBadge

```tsx
<SBadge value={100} max={99} type="success"><span>news</span></SBadge>
```

| Prop        | Type                                                              | Default   | Description |
| ----------- | ----------------------------------------------------------------- | --------- | ----------- |
| `value`     | `string \| number`                                                 | `''`      | The badge content |
| `max`       | `number`                                                          | `99`      | Values above `max` are rendered as `${max}+` |
| `dot`       | `boolean`                                                         | `false`   | Render a dot instead of the value |
| `show`      | `boolean`                                                         | `true`    | Show the badge |
| `type`      | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'default'` | `'danger'` | Badge type |
| `background`| `string`                                                          | –         | Custom background |
| `color`     | `string`                                                          | –         | Custom text colour |

#### SAvatar

```tsx
<SAvatar src="https://example.com/avatar.png" size={64} round />
```

| Prop    | Type                                                     | Default    | Description |
| ------- | -------------------------------------------------------- | ---------- | ----------- |
| `src`   | `string`                                                 | `''`       | Image url |
| `alt`   | `string`                                                 | `''`       | Alternative text |
| `size`  | `'large' \| 'middle' \| 'small' \| 'mini' \| number`     | `'middle'` | Size, a number is treated as pixels |
| `round` | `boolean`                                                | `false`    | Rounded |
| `fit`   | `'cover' \| 'contain' \| 'fill' \| 'none'`               | `'cover'`  | `object-fit` |
| `text`  | `string`                                                 | `''`       | Fallback text |

#### SEmpty

```tsx
<SEmpty content="No data" />
```

| Prop        | Type                | Default   | Description |
| ----------- | ------------------- | --------- | ----------- |
| `content`   | `string`            | `''`      | Description text |
| `imageSize` | `string \| number`  | `60`      | Size of the placeholder image |
| `children`  | `React.ReactNode`   | –         | Custom illustration |

#### SSkeleton

```tsx
<SSkeleton variant="rectangular" width={200} height={80} />
```

| Prop      | Type                                          | Default    | Description |
| --------- | --------------------------------------------- | ---------- | ----------- |
| `variant` | `'text' \| 'circular' \| 'rectangular'`        | `'text'`   | Skeleton shape |
| `width`   | `string \| number`                            | `'100%'`   | Width |
| `height`  | `string \| number`                            | `'16px'`   | Height |
| `lines`   | `number`                                      | `1`        | Number of lines |
| `active`  | `boolean`                                     | `true`     | Shimmer animation |

#### SCard

```tsx
<SCard title="Title" shadow="hover" close onClose={() => {}}>content</SCard>
```

| Prop        | Type                        | Default | Description |
| ----------- | --------------------------- | ------- | ----------- |
| `title`     | `string`                    | `''`    | Card title |
| `round`     | `boolean`                   | `false` | Rounded corners |
| `padding`   | `string \| number`          | `16`    | Body padding |
| `shadow`    | `'hover' \| 'always'`       | `''`    | Shadow behaviour |
| `close`     | `boolean`                   | `false` | Show the close icon |
| `titleBold` | `boolean`                   | `false` | Bold title |

#### SAlert

```tsx
<SAlert type="success" title="Success" close onClose={() => {}}>Operation succeeded</SAlert>
```

| Prop      | Type                                                                            | Default    | Description |
| --------- | ------------------------------------------------------------------------------- | ---------- | ----------- |
| `type`    | `'default' \| 'primary' \| 'success' \| 'danger' \| 'warning' \| 'info'`          | `'default'`| Alert type |
| `title`   | `string`                                                                        | –          | Alert title |
| `close`   | `boolean`                                                                       | `false`    | Show the close icon |
| `simple`  | `boolean`                                                                       | `false`    | Simple style |
| `center`  | `boolean`                                                                       | `false`    | Centre the content |
| `round`   | `boolean`                                                                       | `false`    | Rounded corners |
| `fixed`   | `boolean`                                                                       | `false`    | Fixed position |

#### SProgress

```tsx
<SProgress percentage={60} type="success" stripe />
```

| Prop         | Type                                                                     | Default    | Description |
| ------------ | ------------------------------------------------------------------------ | ---------- | ----------- |
| `percentage` | `number`                                                                 | `0`        | Progress, clamped to `0…100` |
| `type`       | `'default' \| 'primary' \| 'success' \| 'danger' \| 'warning' \| 'info'`   | `'primary'`| Bar colour |
| `height`     | `string \| number`                                                       | –          | Bar height |
| `showText`   | `boolean`                                                                | `true`     | Show the percentage text |
| `stripe`     | `boolean`                                                                | `false`    | Striped bar |

---

### Form

#### SForm / SFormItem

```tsx
<SForm model={model} labelWidth="100px" onSubmit={(data) => console.log(data)}>
  <SFormItem label="Name">
    <SInput value={model.name} onChange={(v) => setModel({ ...model, name: v })} />
  </SFormItem>
</SForm>
```

**SForm**

| Prop           | Type                            | Default   | Description |
| -------------- | ------------------------------- | --------- | ----------- |
| `model`        | `Record<string, any>`           | `{}`      | The form data |
| `labelWidth`   | `string \| number`              | `'80px'`  | Width of the labels |
| `labelPosition`| `'left' \| 'top'`               | `'left'`  | Position of the labels |
| `onSubmit`     | `(data: any) => void`           | –         | Fired on submit |

**SFormItem**

| Prop    | Type          | Default | Description       |
| ------- | ------------- | ------- | ----------------- |
| `label` | `string`      | `''`    | The label text    |
| `prop`  | `string`      | –       | Key inside `model` |

#### SInput

```tsx
<SInput
  value={value}
  onChange={setValue}
  onInput={(v) => console.log(v)}
  clear
  onClear={() => setValue('')}
  before={<span>@</span>}
  after={<span>kg</span>}
/>
```

| Prop         | Type                                  | Default      | Description |
| ------------ | ------------------------------------- | ------------ | ----------- |
| `value`      | `string \| number`                    | `''`         | The value |
| `type`       | `'text' \| 'password' \| 'number'`     | `'text'`     | Input type |
| `size`       | `'large' \| 'middle' \| 'small' \| 'mini'` | `'middle'` | Input size |
| `disabled`   | `boolean`                             | `false`      | Disable the input |
| `readonly`   | `boolean`                             | `false`      | Read only |
| `autofocus`  | `boolean`                             | `false`      | Autofocus |
| `name`       | `string`                              | `'sw-input'` | Native name |
| `placeholder`| `string`                              | `''`         | Placeholder |
| `clear`      | `boolean`                             | `false`      | Show the clear button |
| `showPassword`| `boolean`                            | `false`      | Show the password toggle |
| `search`     | `boolean`                             | `false`      | Render a search button |
| `maxLength`  | `number`                              | –            | Maximum number of characters |
| `icon`       | `string`                              | –            | Icon name rendered before the input |
| `before`     | `React.ReactNode`                     | –            | Content rendered before the input |
| `after`      | `React.ReactNode`                     | –            | Content rendered after the input |
| `searchBtn`  | `React.ReactNode`                     | –            | Replaces the default search button |
| `onInput`    | `(value: string) => void`             | –            | Fired on every keystroke |
| `onChange`   | `(value: string) => void`             | –            | Fired when the value is committed (blur / Enter) |
| `onSearch`   | `(value: string \| number) => void`   | –            | Fired when the search button is used |
| `onClear`    | `() => void`                          | –            | Fired when the value is cleared |

#### STextarea

```tsx
<STextarea value={value} onChange={setValue} rows={4} maxLength={100} showCount />
```

| Prop        | Type                   | Default | Description |
| ----------- | ---------------------- | ------- | ----------- |
| `value`     | `string`               | `''`    | The value |
| `placeholder`| `string`              | `''`    | Placeholder |
| `disabled`  | `boolean`              | `false` | Disable the textarea |
| `rows`      | `number`               | `3`     | Visible rows |
| `maxLength` | `number`               | –       | Maximum number of characters (`maxlength` is accepted as an alias) |
| `showCount` | `boolean`              | `false` | Show the character counter |

#### SInputNumber

```tsx
<SInputNumber value={count} onChange={setCount} min={0} max={10} step={2} />
```

| Prop       | Type                                | Default   | Description |
| ---------- | ----------------------------------- | --------- | ----------- |
| `value`    | `number`                            | `0`       | The value |
| `min`      | `number`                            | `-Infinity` | Minimum value |
| `max`      | `number`                            | `Infinity`  | Maximum value |
| `step`     | `number`                            | `1`       | Step size |
| `disabled` | `boolean`                           | `false`   | Disable the input |
| `size`     | `'large' \| 'middle' \| 'small' \| 'mini'` | `'middle'` | Input size |

#### SCheckbox / SCheckboxGroup

```tsx
<SCheckboxGroup value={checked} onChange={setChecked}>
  <SCheckbox label="a">Option A</SCheckbox>
  <SCheckbox label="b">Option B</SCheckbox>
</SCheckboxGroup>
```

**SCheckbox**

| Prop        | Type                                    | Default | Description |
| ----------- | --------------------------------------- | ------- | ----------- |
| `value`     | `boolean \| string[]`                   | `false` | The checked state when used standalone |
| `label`     | `string \| number \| boolean`           | –       | Identifies the option inside a group |
| `disabled`  | `boolean`                               | `false` | Disable the checkbox |
| `border`    | `boolean`                               | `false` | Bordered style |
| `showLabel` | `boolean`                               | `true`  | Render `label` when there is no `children` |

**SCheckboxGroup**

| Prop         | Type                     | Default | Description |
| ------------ | ------------------------ | ------- | ----------- |
| `value`      | `string[]`               | `[]`    | The selected values (`modelValue` is accepted as an alias) |
| `disabled`   | `boolean`                | `false` | Disable every checkbox |
| `onChange`   | `(value: string[]) => void` | –     | Fired when the selection changes |

#### SRadio / SRadioGroup

```tsx
<SRadioGroup value={value} onChange={setValue}>
  <SRadio label="1">Option 1</SRadio>
  <SRadio label="2">Option 2</SRadio>
</SRadioGroup>
```

**SRadio**

| Prop       | Type                        | Default | Description |
| ---------- | --------------------------- | ------- | ----------- |
| `value`    | `string \| number`          | –       | The value of the radio when used standalone |
| `label`    | `string \| number`          | –       | Identifies the option inside a group |
| `disabled` | `boolean`                   | `false` | Disable the radio |
| `border`   | `boolean`                   | `false` | Bordered style |

**SRadioGroup**

| Prop       | Type                          | Default | Description |
| ---------- | ----------------------------- | ------- | ----------- |
| `value`    | `string \| number`            | `''`    | The selected value (`modelValue` is accepted as an alias) |
| `disabled` | `boolean`                     | `false` | Disable every radio |
| `onChange` | `(value: string \| number) => void` | – | Fired when the selection changes |

#### SSwitch

```tsx
<SSwitch checked={checked} onChange={setChecked} activeColor="#52b35e" />
```

| Prop           | Type                       | Default | Description |
| -------------- | -------------------------- | ------- | ----------- |
| `checked`      | `boolean`                  | `false` | The state |
| `disabled`     | `boolean`                  | `false` | Disable the switch |
| `activeColor`  | `string`                   | –       | Background colour when checked |
| `inactiveColor`| `string`                   | –       | Background colour when unchecked |

#### SSelect / SOption

```tsx
<SSelect
  value={value}
  onChange={setValue}
  onVisibleChange={(visible) => console.log(visible)}
  onFocus={() => console.log('focus')}
  onBlur={() => console.log('blur')}
  clearable
  filterable
  prefix={<span>👤</span>}
>
  <SOption value="1" label="Option 1" />
  <SOption value="2" label="Option 2" disabled />
</SSelect>
```

**SSelect**

| Prop              | Type                                        | Default      | Description |
| ----------------- | ------------------------------------------- | ------------ | ----------- |
| `value`           | `string \| number`                          | `''`         | The selected value |
| `placeholder`     | `string`                                    | `'请选择'`   | Placeholder |
| `disabled`        | `boolean`                                   | `false`      | Disable the select |
| `clearable`       | `boolean`                                   | `false`      | Show the clear button |
| `filterable`      | `boolean`                                   | `false`      | Render a filter input inside the dropdown |
| `size`            | `'large' \| 'middle' \| 'small' \| 'mini'`   | `'middle'`   | Select size |
| `prefix`          | `React.ReactNode`                           | –            | Content rendered in front of the value |
| `onChange`        | `(value: string \| number) => void`         | –            | Fired when an option is selected |
| `onClear`         | `() => void`                                | –            | Fired when the value is cleared |
| `onVisibleChange` | `(visible: boolean) => void`                | –            | Fired when the dropdown opens or closes |
| `onFocus`         | `() => void`                                | –            | Fired when the select gains the focus |
| `onBlur`          | `() => void`                                | –            | Fired when the select loses the focus |

**SOption**

| Prop       | Type                | Default | Description |
| ---------- | ------------------- | ------- | ----------- |
| `value`    | `string \| number`  | –       | The value of the option |
| `label`    | `string`            | –       | The text of the option |
| `disabled` | `boolean`           | `false` | Disable the option |

#### SSlider

```tsx
<SSlider value={value} onChange={setValue} min={0} max={100} step={5} showInput />
```

| Prop        | Type                    | Default | Description |
| ----------- | ----------------------- | ------- | ----------- |
| `value`     | `number`                | `0`     | The value |
| `min`       | `number`                | `0`     | Minimum value |
| `max`       | `number`                | `100`   | Maximum value |
| `step`      | `number`                | `1`     | Step size |
| `disabled`  | `boolean`               | `false` | Disable the slider |
| `showInput` | `boolean`               | `false` | Render a number input |

The thumb can be dragged with the mouse or the keyboard (arrow keys).

#### SDatePicker

```tsx
<SDatePicker value={value} onChange={setValue} placeholder="Pick a date" />
```

| Prop          | Type                   | Default        | Description |
| ------------- | ---------------------- | -------------- | ----------- |
| `value`       | `string`               | `''`           | The selected date, formatted as `YYYY-M-D` |
| `placeholder` | `string`               | `'请选择日期'` | Placeholder |
| `onChange`    | `(value: string) => void` | –           | Fired when a date is picked |

#### SCalendar

```tsx
<SCalendar value={date} onChange={setDate} />
```

| Prop       | Type                      | Default        | Description |
| ---------- | ------------------------- | -------------- | ----------- |
| `value`    | `Date`                    | `new Date()`   | The selected date |
| `onChange` | `(date: Date) => void`    | –              | Fired when a day is picked |

#### SUpload

```tsx
<SUpload
  limit={3}
  multiple
  onChange={(files) => console.log(files)}
  onExceed={(files, limit) => console.log(files, limit)}
  onRemove={(target, index) => console.log(target, index)}
/>
```

| Prop        | Type                            | Default | Description |
| ----------- | ------------------------------- | ------- | ----------- |
| `accept`    | `string`                        | `'*'`   | Accepted mime types |
| `multiple`  | `boolean`                       | `false` | Allow multiple files |
| `limit`     | `number`                        | `3`     | Maximum number of files, `0` disables the limit |
| `onChange`  | `(files: File[]) => void`       | –       | Fired when files are picked, with the accepted files |
| `onExceed`  | `(files: File[], limit: number) => void` | – | Fired when the limit is exceeded, with the rejected files and the limit |
| `onRemove`  | `(target: string, index: number) => void` | – | Fired when a file is removed, with its url and its index |

#### SCountDown

```tsx
const ref = useRef<SCountDownInstance>(null);
<SCountDown ref={ref} time={60 * 1000} format="HH:mm:ss" />;
```

| Prop         | Type                        | Default      | Description |
| ------------ | --------------------------- | ------------ | ----------- |
| `time`       | `number`                    | `0`          | The countdown duration in milliseconds |
| `format`     | `string`                    | `'HH:mm:ss'` | The format, supports `DD`, `HH`, `mm`, `ss` and `S` |
| `autoStart`  | `boolean`                   | `true`       | Start the countdown immediately |
| `onChange`   | `(current: number) => void` | –            | Fired on every tick |
| `onFinish`   | `() => void`                | –            | Fired when the countdown reaches zero |

The instance exposes `start()`, `stop()` and `reset(time?)` through a ref.

---

### Navigation

#### SMenu / SMenuItem

```tsx
<SMenu mode="vertical" defaultActive="1" onSelect={(index) => console.log(index)}>
  <SMenuItem index="1">Item 1</SMenuItem>
  <SMenuItem index="2" disabled>Item 2</SMenuItem>
</SMenu>
```

**SMenu**

| Prop           | Type                          | Default    | Description |
| -------------- | ----------------------------- | ---------- | ----------- |
| `mode`         | `'horizontal' \| 'vertical'`  | `'vertical'` | Menu direction |
| `defaultActive`| `string`                      | `''`       | The initially highlighted item |
| `onSelect`     | `(index: string) => void`     | –          | Fired when an item is selected |

**SMenuItem**

| Prop       | Type      | Default | Description |
| ---------- | --------- | ------- | ----------- |
| `index`    | `string`  | `''`    | The identifier of the item |
| `disabled` | `boolean` | `false` | Disable the item |

#### SBreadcrumb / SBreadcrumbItem

```tsx
<SBreadcrumb separator=">">
  <SBreadcrumbItem to="/">Home</SBreadcrumbItem>
  <SBreadcrumbItem>Details</SBreadcrumbItem>
</SBreadcrumb>
```

**SBreadcrumb**

| Prop       | Type     | Default | Description |
| ---------- | -------- | ------- | ----------- |
| `separator`| `string` | `'/'`   | The separator between two items |

**SBreadcrumbItem**

| Prop       | Type     | Default | Description |
| ---------- | -------- | ------- | ----------- |
| `to`       | `string` | –       | Renders a link |
| `separator`| `string` | inherited | Overrides the separator |

#### STabs / STabsItem

```tsx
<STabs value={tab} onChange={setTab}>
  <STabsItem label="First" name="first">First panel</STabsItem>
  <STabsItem label="Second" name="second">Second panel</STabsItem>
</STabs>
```

**STabs**

| Prop       | Type                                | Default | Description |
| ---------- | ----------------------------------- | ------- | ----------- |
| `value`    | `string \| number`                  | `0`     | The active tab (`modelValue` is accepted as an alias) |
| `onChange` | `(name: string \| number) => void`  | –       | Fired when the active tab changes |

**STabsItem**

| Prop     | Type                            | Default | Description |
| -------- | ------------------------------- | ------- | ----------- |
| `label`  | `string`                        | –       | The text of the tab |
| `name`   | `string \| number`              | `0`     | Identifies the tab |

#### SSteps / SStepsItem

```tsx
<SSteps current={2}>
  <SStepsItem title="Step one" description="The first step" />
  <SStepsItem title="Step two" />
  <SStepsItem title="Step three" />
</SSteps>
```

**SSteps**

| Prop      | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `current` | `number` | `1`     | The 1-based index of the current step |

**SStepsItem**

| Prop         | Type                                        | Default   | Description |
| ------------ | ------------------------------------------- | --------- | ----------- |
| `title`      | `string`                                    | –         | The step title |
| `description`| `string`                                    | –         | The step description |
| `status`     | `'wait' \| 'active' \| 'finish' \| 'error'`  | derived   | Explicit status, derived from `current` when omitted |

#### SDropdown / SDropdownItem

```tsx
<SDropdown trigger="hover" triggerContent={<span>Menu</span>}>
  <SDropdownItem onClick={() => {}}>Item 1</SDropdownItem>
  <SDropdownItem disabled>Item 2</SDropdownItem>
</SDropdown>
```

**SDropdown**

| Prop            | Type                                                | Default    | Description |
| --------------- | --------------------------------------------------- | ---------- | ----------- |
| `trigger`       | `'hover' \| 'click'`                                | `'hover'`  | How the dropdown opens |
| `triggerContent`| `React.ReactNode`                                   | –          | The trigger, the first child is used when omitted |
| `children`      | `React.ReactNode \| ((close: () => void) => ReactNode)` | –      | The menu, may be a render function receiving `close` |

**SDropdownItem**

| Prop       | Type         | Default | Description |
| ---------- | ------------ | ------- | ----------- |
| `disabled` | `boolean`    | `false` | Disable the item |
| `onClick`  | `() => void` | –       | Fired when the item is clicked, the dropdown closes afterwards |

#### SPagination

```tsx
<SPagination
  total={200}
  current={page}
  pageSize={10}
  pageSelect={[10, 20, 50]}
  onChange={setPage}
  onSizeChange={(size) => console.log(size)}
/>
```

| Prop              | Type                        | Default | Description |
| ----------------- | --------------------------- | ------- | ----------- |
| `total`           | `number`                    | –       | The total number of records |
| `current`         | `number`                    | `1`     | The current page |
| `pageSize`        | `number`                    | `10`    | The number of records per page |
| `pageSelect`      | `number[]`                  | –       | The available page sizes, renders a size selector |
| `showJumpSearch`  | `boolean`                   | `false` | Render the "jump to page" input |
| `onChange`        | `(page: number) => void`    | –       | Fired when the page changes |
| `onSizeChange`     | `(pageSize: number) => void`| –       | Fired when the page size changes |

---

### Data

#### STable

```tsx
<STable
  data={rows}
  columns={[{ key: 'name', title: 'Name', width: 120 }]}
  border
  stripe
  select
  num
  tfoot={<tr><td colSpan={2}>Total</td></tr>}
  empty={<span>Nothing here</span>}
  onSelect={(rows) => console.log(rows)}
/>
```

| Prop         | Type                                          | Default | Description |
| ------------ | --------------------------------------------- | ------- | ----------- |
| `data`       | `Record<string, any>[]`                       | `[]`    | The rows |
| `columns`    | `TableColumn[]`                               | `[]`    | The columns |
| `border`     | `boolean`                                     | `false` | Draw the borders |
| `stripe`     | `boolean`                                     | `false` | Zebra striping |
| `hover`      | `boolean`                                     | `true`  | Highlight the hovered row |
| `select`     | `boolean`                                     | `false` | Render the selection column |
| `num`        | `boolean`                                     | `false` | Render the row number column |
| `height`     | `string \| number`                            | –       | Height of the scrollable area |
| `maxHeight`  | `string \| number`                            | –       | Maximum height of the scrollable area |
| `tfoot`      | `React.ReactNode`                             | –       | Content of the `<tfoot>` |
| `empty`      | `React.ReactNode`                             | –       | Replaces the "no data" placeholder |
| `onSelect`   | `(rows: Record<string, any>[]) => void`       | –       | Fired when the selection changes |
| `onRowClick` | `(row: Record<string, any>, index: number) => void` | –   | Fired when a row is clicked |

**TableColumn**

| Prop      | Type                                                            | Description |
| --------- | --------------------------------------------------------------- | ----------- |
| `key`     | `string`                                                        | The key of the rendered field |
| `title`   | `string`                                                        | The header text |
| `width`   | `string \| number`                                              | Column width |
| `minWidth`| `string \| number`                                              | Minimum column width |
| `align`   | `'left' \| 'center' \| 'right'`                                 | Text alignment |
| `sortable`| `boolean`                                                       | Render the sort icon |
| `render`  | `(row, column, index) => any`                                  | Custom cell renderer |

#### STree / STreeNode

```tsx
<STree
  data={[{ label: 'Root', key: 'root', children: [{ label: 'Child', key: 'child' }] }]}
  showCheckbox
  defaultExpandAll
  onSelect={(node) => console.log(node)}
  onCheck={(node, checked) => console.log(node, checked)}
  onToggle={(key, expanded) => console.log(key, expanded)}
  onCheckedKeysChange={(keys) => console.log(keys)}
  onExpandedKeysChange={(keys) => console.log(keys)}
/>
```

**STree**

| Prop                   | Type                                          | Default | Description |
| ---------------------- | --------------------------------------------- | ------- | ----------- |
| `data`                 | `TreeNodeData[]`                              | `[]`    | The nodes |
| `showCheckbox`         | `boolean`                                     | `false` | Render a checkbox in front of every node |
| `defaultExpandAll`     | `boolean`                                     | `false` | Expand every node on the first render |
| `checkedKeys`          | `string[]`                                    | –       | The checked nodes — controlled |
| `defaultCheckedKeys`   | `string[]`                                    | `[]`    | The initially checked nodes — uncontrolled |
| `expandedKeys`         | `string[]`                                    | –       | The expanded nodes — controlled |
| `defaultExpandedKeys`  | `string[]`                                    | `[]`    | The initially expanded nodes — uncontrolled |
| `onSelect`             | `(node: TreeNodeData) => void`                | –       | Fired when a node is clicked |
| `onCheck`              | `(node: TreeNodeData, checked: boolean) => void` | –    | Fired when a checkbox is toggled — the node and its descendants are checked |
| `onToggle`             | `(key: string, expanded: boolean) => void`     | –       | Fired when a node is expanded or collapsed |
| `onCheckedKeysChange`  | `(keys: string[]) => void`                    | –       | Fired when the checked keys change |
| `onExpandedKeysChange` | `(keys: string[]) => void`                    | –       | Fired when the expanded keys change |

**TreeNodeData**

| Prop       | Type            | Description |
| ---------- | --------------- | ----------- |
| `label`    | `string`        | The text of the node |
| `key`      | `string`        | The expansion / check key, defaults to `label` |
| `children` | `TreeNodeData[]`| The child nodes |
| `disabled` | `boolean`       | Disable the node |

**STreeNode** renders the same tree manually:

```tsx
<STree>
  <STreeNode label="Root">
    <STreeNode label="Child" />
  </STreeNode>
</STree>
```

---

### Feedback

#### SDialog

```tsx
<SDialog
  visible={visible}
  title="Title"
  width={480}
  appendToBody
  headerBefore={<span>★</span>}
  footer={<SButton onClick={() => setVisible(false)}>Close</SButton>}
  onClose={() => setVisible(false)}
>
  content
</SDialog>
```

| Prop            | Type              | Default   | Description |
| --------------- | ----------------- | --------- | ----------- |
| `visible`       | `boolean`         | `false`   | Show the dialog |
| `title`         | `string`          | `''`      | The title |
| `width`         | `string \| number`| –         | The width of the dialog |
| `fullscreen`    | `boolean`         | `false`   | Full screen dialog |
| `showMask`      | `boolean`         | `true`    | Render the mask |
| `maskClose`     | `boolean`         | `true`    | Close when the mask is clicked |
| `appendToBody`  | `boolean`         | `false`   | Render the dialog at the end of `document.body` |
| `showHeader`    | `boolean`         | `true`    | Render the header |
| `showCloseIcon` | `boolean`         | `true`    | Render the close icon |
| `headerBefore`  | `React.ReactNode` | –         | Rendered before the title |
| `headerAfter`   | `React.ReactNode` | –         | Rendered after the title |
| `footer`        | `React.ReactNode` | –         | Rendered below the body |

#### SConfirmBox

```tsx
<SConfirmBox
  show={visible}
  title="Are you sure?"
  content="This action cannot be undone."
  onConfirm={async () => {}}
  onCancel={() => {}}
  onClose={() => setVisible(false)}
/>
```

| Prop          | Type                          | Default   | Description |
| ------------- | ----------------------------- | --------- | ----------- |
| `show`        | `boolean`                     | `false`   | Show the box |
| `title`       | `string`                      | `''`      | The title |
| `content`     | `string`                      | `''`      | The message |
| `confirmText` | `string`                      | `'确定'`  | The label of the confirm button |
| `cancelText`  | `string`                      | `'取消'`  | The label of the cancel button |
| `onConfirm`   | `() => void \| Promise<void>` | –         | Fired when the confirm button is clicked |
| `onCancel`    | `() => void \| Promise<void>` | –         | Fired when the cancel button is clicked |
| `onClose`     | `() => void`                  | –         | Fired when the box closes |

#### SMessage / showMessage

```tsx
<SMessage message="Saved" type="success" duration={3000} close onClose={() => {}} />

showMessage({ message: 'Saved', type: 'success', duration: 3000 });
```

| Prop        | Type                                                                    | Default    | Description |
| ----------- | ----------------------------------------------------------------------- | ---------- | ----------- |
| `message`   | `React.ReactNode`                                                       | `''`       | The content |
| `type`      | `'default' \| 'primary' \| 'success' \| 'danger' \| 'warning'`           | `'default'`| Message type |
| `close`     | `boolean`                                                               | `false`    | Show the close icon |
| `duration`  | `number`                                                                | `2500`     | Milliseconds before the message disappears, `0` keeps it visible |
| `round`     | `boolean`                                                               | `false`    | Rounded corners |
| `placement` | `'top' \| 'top-left' \| 'top-right' \| 'bottom' \| 'bottom-left' \| 'bottom-right'` | `'top'` | Position |
| `onClose`   | `() => void`                                                            | –          | Fired when the message closes |

The timer is paused while the pointer hovers the message.

#### SNotification / showNotification

```tsx
<SNotification title="Title" message="Body" type="info" onClose={() => {}} />

showNotification({ title: 'Title', message: 'Body', type: 'info' });
```

Same props as `SMessage`, minus `round` differences — `placement` is one of
`'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'` and defaults to
`'top-right'`.

#### SLoading

```tsx
<SLoading visible={loading} text="Loading…" fullscreen />
```

| Prop         | Type      | Default | Description |
| ------------ | --------- | ------- | ----------- |
| `visible`    | `boolean` | `false` | Show the loader |
| `text`       | `string`  | `''`    | The label |
| `color`      | `string`  | `''`    | The colour of the spinner |
| `fullscreen` | `boolean` | `false` | Cover the whole viewport |
| `background` | `string`  | `''`    | The background colour |

#### STooltip

```tsx
<STooltip content="Tooltip" position="top" state="hover">
  <span>Hover me</span>
</STooltip>
```

| Prop          | Type                                            | Default    | Description |
| ------------- | ----------------------------------------------- | ---------- | ----------- |
| `content`     | `string \| number`                              | `''`       | The content |
| `position`    | `'top' \| 'bottom' \| 'right' \| 'left'`         | `'bottom'` | The position |
| `disabled`    | `boolean`                                       | `false`    | Disable the tooltip |
| `state`       | `'hover' \| 'active' \| 'always'`                | `'hover'`  | When the tooltip is shown |
| `noArrow`     | `boolean`                                       | `false`    | Hide the arrow |
| `bold`        | `boolean`                                       | `false`    | Bold text |
| `bright`      | `boolean`                                       | `false`    | Bright background |
| `background`  | `string`                                        | `''`       | Custom background |
| `fontColor`   | `string`                                        | `''`       | Custom text colour |

---

### Utilities

#### SRipple

```tsx
<SRipple type="primary" duration={500} startOpacity={0.8} endOpacity={0}>
  <span>Ripple</span>
</SRipple>
```

| Prop           | Type                                                                     | Default    | Description |
| -------------- | ------------------------------------------------------------------------ | ---------- | ----------- |
| `ripplesColor` | `string`                                                                 | `''`       | Custom ripple colour |
| `duration`     | `number`                                                                 | `400`      | The duration of the animation in milliseconds |
| `type`         | `'default' \| 'primary' \| 'success' \| 'danger' \| 'warning' \| 'info'`   | `'default'`| The ripple colour |
| `disabled`     | `boolean`                                                                | `false`    | Disable the effect |
| `startOpacity` | `number`                                                                 | `0.6`      | The opacity at the beginning |
| `endOpacity`   | `number`                                                                 | `0`        | The opacity at the end |

#### SWatermark

```tsx
<SWatermark text="Internal">content</SWatermark>
```

| Prop    | Type     | Default      | Description |
| ------- | -------- | ------------ | ----------- |
| `text`  | `string` | `'watermark'`| The watermark text |
| `gap`   | `number` | `20`         | The gap between two watermarks |

#### SImage

```tsx
<SImage src="https://example.com/a.png" width={200} height={120} fit="cover" round />
```

| Prop     | Type                                             | Default  | Description |
| -------- | ------------------------------------------------ | -------- | ----------- |
| `src`    | `string`                                         | `''`     | The image url |
| `alt`    | `string`                                         | `''`     | Alternative text |
| `width`  | `string \| number`                               | –        | The width |
| `height` | `string \| number`                               | –        | The height |
| `fit`    | `'cover' \| 'contain' \| 'fill' \| 'none'`         | `'cover'`| `object-fit` |
| `round`  | `boolean`                                        | `false`  | Rounded corners |
| `block`  | `boolean`                                        | `false`  | Full width |

#### SImagePreview

```tsx
<SImagePreview src="https://example.com/a.png" />
```

| Prop  | Type     | Default | Description |
| ----- | -------- | ------- | ----------- |
| `src` | `string` | `''`    | The image url |

#### SInfiniteScrolling

```tsx
<SInfiniteScrolling distance={100} onLoadMore={loadMore} loading="Loading…">
  {items}
</SInfiniteScrolling>
```

| Prop         | Type              | Default | Description |
| ------------ | ----------------- | ------- | ----------- |
| `distance`   | `number`          | `100`   | Distance from the bottom that triggers `onLoadMore` |
| `onLoadMore` | `() => void`      | –       | Fired when the bottom is reached |
| `loading`    | `React.ReactNode` | –       | Rendered below the content |

#### SBackTop

```tsx
<SBackTop target="#scroll-container" visibleHeight={200} top={0} />
```

| Prop           | Type     | Default | Description |
| -------------- | -------- | ------- | ----------- |
| `target`       | `string` | –       | A css selector pointing at the scrollable container |
| `visibleHeight`| `number` | `200`   | The scroll offset above which the button appears |
| `top`          | `number` | `0`     | The offset the button scrolls back to |

---

## Browser support

| Browser            | Supported versions |
| ------------------ | ------------------ |
| Chrome             | 80+                |
| Edge               | 80+                |
| Firefox            | 78+                |
| Safari              | 13+                |
| iOS Safari          | 13+                |
| Android Browser    | 80+                |

The library is built with the `es2023` target and requires a browser with
`ResizeObserver`, `PointerEvent` and `URL.createObjectURL` support.

---

## Contributing

```bash
git clone https://github.com/SimpleWidget/SimpleWidget_for_React.git
cd SimpleWidget_for_React
pnpm install
pnpm dev          # start the demo application
pnpm lint         # eslint
pnpm typecheck    # tsc --noEmit
pnpm test:run     # vitest
pnpm build        # build the library into dist/
```

Please keep the Vue 3 implementation as the reference: the class names, the
props and the behaviour should stay in sync across the frameworks.

---

## License

[MIT](./LICENSE) © [Tyh2001](https://github.com/Tyh2001) and
[Coan](https://github.com/cheungkooho@gmail.com)
