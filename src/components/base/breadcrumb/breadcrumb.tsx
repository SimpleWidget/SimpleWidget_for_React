import React from 'react';
import { BreadcrumbContext } from './breadcrumb-context';
import '../../../theme/breadcrumb.scss';

export { BreadcrumbContext };
export type { BreadcrumbContextType } from './breadcrumb-context';

export interface BreadcrumbProps {
  /** The separator rendered between two items. */
  separator?: string;
  children?: React.ReactNode;
}

/**
 * Breadcrumb — renders a navigation trail of `SBreadcrumbItem`s.
 */
export const SBreadcrumb: React.FC<BreadcrumbProps> = ({
  separator = '/',
  children,
}) => {
  return (
    <BreadcrumbContext.Provider value={{ separator }}>
      <div className="sw-breadcrumb">{children}</div>
    </BreadcrumbContext.Provider>
  );
};

export default SBreadcrumb;
