/**
 * SimpleWidget for React — a cross framework UI component library.
 *
 * Every component is exported both as a named export (`SButton`) and as the
 * default export of its own module.
 */

import './theme/base.scss';

/* ---------------------------------------------------------------- layout */
export { default as SLayout } from './components/base/layout/layout';
export { default as SBox } from './components/base/box/box';
export { default as SSpace } from './components/base/space/space';
export { default as SDivider } from './components/base/divider/divider';

/* -------------------------------------------------------------- basic ui */
export { default as SButton } from './components/base/button/button';
export { default as SIcon } from './components/base/icon/icon';
export { default as SLink } from './components/base/link/link';
export { default as STag } from './components/base/tag/tag';
export { default as SBadge } from './components/base/badge/badge';
export { default as SAvatar } from './components/base/avatar/avatar';
export { default as SEmpty } from './components/base/empty/empty';
export { default as SSkeleton } from './components/base/skeleton/skeleton';
export { default as SCard } from './components/base/card/card';
export { default as SAlert } from './components/base/alert/alert';
export { default as SProgress } from './components/base/progress/progress';

/* ----------------------------------------------------------------- forms */
export { default as SForm } from './components/base/form/form';
export { default as SFormItem } from './components/base/form-item/form-item';
export { default as SInput } from './components/base/input/input';
export { default as STextarea } from './components/base/textarea/textarea';
export { default as SInputNumber } from './components/base/input-number/input-number';
export { default as SCheckbox } from './components/base/checkbox/checkbox';
export { default as SCheckboxGroup } from './components/base/checkbox-group/checkbox-group';
export { default as SRadio } from './components/base/radio/radio';
export { default as SRadioGroup } from './components/base/radio-group/radio-group';
export { default as SSwitch } from './components/base/switch/switch';
export { default as SSelect } from './components/base/select/select';
export { default as SOption } from './components/base/option/option';
export { default as SSlider } from './components/base/slider/slider';
export { default as SDatePicker } from './components/base/date-picker/date-picker';
export { default as SCalendar } from './components/base/calendar/calendar';
export { default as SUpload } from './components/base/upload/upload';
export { default as SCountDown } from './components/base/count-down/count-down';

/* --------------------------------------------------------------- navigation */
export { default as SMenu } from './components/base/menu/menu';
export { default as SMenuItem } from './components/base/menu-item/menu-item';
export { default as SBreadcrumb } from './components/base/breadcrumb/breadcrumb';
export { default as SBreadcrumbItem } from './components/base/breadcrumb-item/breadcrumb-item';
export { default as STabs } from './components/base/tabs/tabs';
export { default as STabsItem } from './components/base/tabs-item/tabs-item';
export { default as SSteps } from './components/base/steps/steps';
export { default as SStepsItem } from './components/base/steps-item/steps-item';
export { default as SDropdown } from './components/base/dropdown/dropdown';
export { default as SDropdownItem } from './components/base/dropdown-item/dropdown-item';
export { default as SPagination } from './components/base/pagination/pagination';

/* ------------------------------------------------------------------- data */
export { default as STable } from './components/base/table/table';
export { default as STree } from './components/base/tree/tree';
export { default as STreeNode } from './components/base/tree-node/tree-node';

/* --------------------------------------------------------------- feedback */
export { default as SDialog } from './components/base/dialog/dialog';
export { default as SConfirmBox } from './components/base/confirm-box/confirm-box';
export { default as SMessage, showMessage } from './components/base/message/message';
export {
  default as SNotification,
  showNotification,
} from './components/base/notification/notification';
export { default as SLoading } from './components/base/loading/loading';
export { default as STooltip } from './components/base/tooltip/tooltip';

/* -------------------------------------------------------------- utilities */
export { default as SRipple } from './components/base/ripple/ripple';
export { default as SWatermark } from './components/base/watermark/watermark';
export { default as SImage } from './components/base/image/image';
export { default as SImagePreview } from './components/base/image-preview/image-preview';
export { default as SInfiniteScrolling } from './components/base/infinite-scrolling/infinite-scrolling';
export { default as SBackTop } from './components/base/back-top/back-top';

/* ------------------------------------------------------------------ types */
export type { AlertProps } from './components/base/alert/alert';
export type { AvatarProps } from './components/base/avatar/avatar';
export type { BackTopProps } from './components/base/back-top/back-top';
export type { BadgeProps } from './components/base/badge/badge';
export type { BoxProps } from './components/base/box/box';
export type { BreadcrumbProps } from './components/base/breadcrumb/breadcrumb';
export type { BreadcrumbItemProps } from './components/base/breadcrumb-item/breadcrumb-item';
export type { ButtonProps } from './components/base/button/button';
export type { CalendarProps } from './components/base/calendar/calendar';
export type { CardProps } from './components/base/card/card';
export type { CheckboxProps } from './components/base/checkbox/checkbox';
export type { CheckboxGroupProps } from './components/base/checkbox-group/checkbox-group';
export type { ConfirmBoxProps } from './components/base/confirm-box/confirm-box';
export type { CountDownProps, CountDownInstance } from './components/base/count-down/count-down';
export type { DatePickerProps } from './components/base/date-picker/date-picker';
export type { DialogProps } from './components/base/dialog/dialog';
export type { DividerProps } from './components/base/divider/divider';
export type { DropdownProps } from './components/base/dropdown/dropdown';
export type { DropdownItemProps } from './components/base/dropdown-item/dropdown-item';
export type { EmptyProps } from './components/base/empty/empty';
export type { FormProps } from './components/base/form/form';
export type { FormItemProps } from './components/base/form-item/form-item';
export type { IconProps } from './components/base/icon/icon';
export type { ImageProps } from './components/base/image/image';
export type { ImagePreviewProps } from './components/base/image-preview/image-preview';
export type { InfiniteScrollingProps } from './components/base/infinite-scrolling/infinite-scrolling';
export type { InputProps } from './components/base/input/input';
export type { InputNumberProps } from './components/base/input-number/input-number';
export type { LayoutProps } from './components/base/layout/layout';
export type { LinkProps } from './components/base/link/link';
export type { LoadingProps } from './components/base/loading/loading';
export type { MenuProps } from './components/base/menu/menu';
export type { MenuItemProps } from './components/base/menu-item/menu-item';
export type {
  MessageProps,
  MessageType,
  MessagePlacement,
  ShowMessageOptions,
} from './components/base/message/message';
export type {
  NotificationProps,
  NotificationType,
  NotificationPlacement,
  ShowNotificationOptions,
} from './components/base/notification/notification';
export type { OptionProps } from './components/base/option/option';
export type { PaginationProps } from './components/base/pagination/pagination';
export type { ProgressProps } from './components/base/progress/progress';
export type { RadioProps } from './components/base/radio/radio';
export type { RadioGroupProps } from './components/base/radio-group/radio-group';
export type { RippleProps } from './components/base/ripple/ripple';
export type { SelectProps } from './components/base/select/select-context';
export type { SkeletonProps } from './components/base/skeleton/skeleton';
export type { SliderProps } from './components/base/slider/slider';
export type { SpaceProps } from './components/base/space/space';
export type { StepsProps } from './components/base/steps/steps';
export type { StepsItemProps, StepsStatus } from './components/base/steps-item/steps-item';
export type { SwitchProps } from './components/base/switch/switch';
export type { TableProps, TableColumn } from './components/base/table/table';
export type { TabsProps } from './components/base/tabs/tabs';
export type { TabsItemProps } from './components/base/tabs-item/tabs-item';
export type { TagProps } from './components/base/tag/tag';
export type { TextareaProps } from './components/base/textarea/textarea';
export type { TooltipProps } from './components/base/tooltip/tooltip';
export type { TreeProps } from './components/base/tree/tree';
export type { TreeNodeData } from './components/base/tree/tree-context';
export type { TreeNodeProps } from './components/base/tree-node/tree-node';
export type { UploadProps } from './components/base/upload/upload';
export type { WatermarkProps } from './components/base/watermark/watermark';
