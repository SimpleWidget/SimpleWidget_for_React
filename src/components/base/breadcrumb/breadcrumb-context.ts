import { createContext, useContext } from 'react';

export interface BreadcrumbContextType {
  separator: string;
}

export const BreadcrumbContext = createContext<BreadcrumbContextType>({
  separator: '/',
});

export const useBreadcrumbContext = () => useContext(BreadcrumbContext);
