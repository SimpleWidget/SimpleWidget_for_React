import { createContext, useContext } from 'react';

export interface StepsContextType {
  current: number;
}

export const StepsContext = createContext<StepsContextType>({ current: 1 });

export const useStepsContext = () => useContext(StepsContext);
