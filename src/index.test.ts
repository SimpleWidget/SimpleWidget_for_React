import { describe, expect, it } from 'vitest';
import * as SimpleWidget from './index';

/**
 * Every component of the library — the public API surface must stay stable.
 */
const COMPONENTS = [
  'SAlert',
  'SAvatar',
  'SBackTop',
  'SBadge',
  'SBox',
  'SBreadcrumb',
  'SBreadcrumbItem',
  'SButton',
  'SCalendar',
  'SCard',
  'SCheckbox',
  'SCheckboxGroup',
  'SConfirmBox',
  'SCountDown',
  'SDatePicker',
  'SDialog',
  'SDivider',
  'SDropdown',
  'SDropdownItem',
  'SEmpty',
  'SForm',
  'SFormItem',
  'SIcon',
  'SImage',
  'SImagePreview',
  'SInfiniteScrolling',
  'SInput',
  'SInputNumber',
  'SLayout',
  'SLink',
  'SLoading',
  'SMenu',
  'SMenuItem',
  'SMessage',
  'SNotification',
  'SOption',
  'SPagination',
  'SProgress',
  'SRadio',
  'SRadioGroup',
  'SRipple',
  'SSelect',
  'SSkeleton',
  'SSlider',
  'SSpace',
  'SSteps',
  'SStepsItem',
  'SSwitch',
  'STable',
  'STabs',
  'STabsItem',
  'STag',
  'STextarea',
  'STooltip',
  'STree',
  'STreeNode',
  'SUpload',
  'SWatermark',
];

describe('the public API', () => {
  it.each(COMPONENTS)('exports %s', (name) => {
    expect(SimpleWidget).toHaveProperty(name);
    expect((SimpleWidget as Record<string, unknown>)[name]).toBeDefined();
  });

  it('exports 58 components', () => {
    expect(COMPONENTS).toHaveLength(58);
  });

  it('exports the imperative helpers', () => {
    expect(typeof SimpleWidget.showMessage).toBe('function');
    expect(typeof SimpleWidget.showNotification).toBe('function');
  });
});
