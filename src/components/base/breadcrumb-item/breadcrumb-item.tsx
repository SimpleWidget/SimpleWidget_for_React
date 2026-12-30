import React from 'react';
import { useBreadcrumbContext } from '../breadcrumb/breadcrumb-context';

export interface BreadcrumbItemProps {
  to?: string;
  /** Overrides the separator provided by the parent `SBreadcrumb`. */
  separator?: string;
  children?: React.ReactNode;
}

/**
 * BreadcrumbItem — a single entry of a `SBreadcrumb`.
 */
export const SBreadcrumbItem: React.FC<BreadcrumbItemProps> = ({
  to,
  separator,
  children,
}) => {
  const { separator: inheritedSeparator } = useBreadcrumbContext();
  const activeSeparator = separator ?? inheritedSeparator;

  return (
    <div className="sw-breadcrumb__item">
      {to ? (
        <a className="sw-breadcrumb__link" href={to}>{children}</a>
      ) : (
        <span>{children}</span>
      )}
      <span className="sw-breadcrumb__separator">{activeSeparator}</span>
    </div>
  );
};

export default SBreadcrumbItem;
