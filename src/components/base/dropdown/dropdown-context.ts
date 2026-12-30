import { createContext, useContext } from 'react';

export interface DropdownContextType {
  isShow: boolean;
  setIsShow: (show: boolean) => void;
  close: () => void;
}

export const DropdownContext = createContext<DropdownContextType>({
  isShow: false,
  setIsShow: () => {},
  close: () => {},
});

export const useDropdownContext = () => useContext(DropdownContext);
