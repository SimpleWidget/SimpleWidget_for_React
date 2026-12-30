import React from 'react';
import { useStepsContext } from '../steps/steps-context';

export type StepsStatus = 'wait' | 'active' | 'finish' | 'error';

export interface StepsItemProps {
  title: string;
  description?: string;
  /**
   * Explicit status. When omitted the status is derived from the `current`
   * index of the parent `SSteps`.
   */
  status?: StepsStatus;
  /** 1-based position of the step. Assigned automatically by `SSteps`. */
  index?: number;
  children?: React.ReactNode;
}

/**
 * StepsItem — a single step of a `SSteps`.
 */
export const SStepsItem: React.FC<StepsItemProps> = ({
  title,
  description,
  status,
  index = 0,
  children,
}) => {
  const { current } = useStepsContext();

  const resolvedStatus: StepsStatus =
    status ?? (index < current ? 'finish' : index === current ? 'active' : 'wait');

  const dotContent =
    resolvedStatus === 'finish' ? '✓' : resolvedStatus === 'error' ? '✕' : index;

  return (
    <div className="sw-steps__item">
      <div className={`sw-steps__dot sw-steps__dot--${resolvedStatus}`}>
        <span>{dotContent}</span>
      </div>
      <div className="sw-steps__content">
        <div className="sw-steps__title">{title}</div>
        {description && <div className="sw-steps__description">{description}</div>}
      </div>
      {!children && (
        <div className={`sw-steps__line sw-steps__line--${resolvedStatus}`} />
      )}
      {children}
    </div>
  );
};

export default SStepsItem;
