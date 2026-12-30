import { createContext, useContext } from 'react';

export interface TabsContextType {
  activeName: string | number;
  changeTab: (name: string | number) => void;
}

export const TabsContext = createContext<TabsContextType>({
  activeName: '',
  changeTab: () => {},
});

export const useTabsContext = () => useContext(TabsContext);
