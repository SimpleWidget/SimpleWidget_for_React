import React from 'react';
import { StepsContext } from './steps-context';
import SStepsItem from '../steps-item/steps-item';
import '../../../theme/steps.scss';

export { StepsContext };
export type { StepsContextType } from './steps-context';

export interface StepsProps {
  /** The 1-based index of the step currently in progress. */
  current?: number;
  children?: React.ReactNode;
}

/**
 * Steps — renders a `SStepsItem` for every child.
 */
export const SSteps: React.FC<StepsProps> = ({
  current = 1,
  children,
}) => {
  const items = React.Children.toArray(children).filter(React.isValidElement);

  return (
    <StepsContext.Provider value={{ current }}>
      <div className="sw-steps">
        {items.map((item, index) => {
          if (!React.isValidElement(item)) return null;
          return React.cloneElement(
            item as React.ReactElement<{ index?: number }>,
            { index: index + 1 }
          );
        })}
      </div>
    </StepsContext.Provider>
  );
};

export { SStepsItem };
export default SSteps;
