import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import SSteps from './steps';
import SStepsItem from '../steps-item/steps-item';

describe('SSteps', () => {
  it('renders a step for every child', () => {
    render(
      <SSteps current={2}>
        <SStepsItem title="One" description="The first step" />
        <SStepsItem title="Two" />
        <SStepsItem title="Three" />
      </SSteps>
    );

    expect(screen.getByText('One')).toBeInTheDocument();
    expect(screen.getByText('The first step')).toBeInTheDocument();
    expect(document.querySelectorAll('.sw-steps__item')).toHaveLength(3);
  });

  it('derives the status from the current step', () => {
    const { container } = render(
      <SSteps current={2}>
        <SStepsItem title="One" />
        <SStepsItem title="Two" />
        <SStepsItem title="Three" />
      </SSteps>
    );

    const dots = container.querySelectorAll('.sw-steps__dot');
    expect(dots[0]).toHaveClass('sw-steps__dot--finish');
    expect(dots[1]).toHaveClass('sw-steps__dot--active');
    expect(dots[2]).toHaveClass('sw-steps__dot--wait');
  });

  it('honours an explicit status', () => {
    const { container } = render(
      <SSteps current={1}>
        <SStepsItem title="One" status="error" />
      </SSteps>
    );

    expect(container.querySelector('.sw-steps__dot')).toHaveClass('sw-steps__dot--error');
  });

  it('numbers the steps', () => {
    const { container } = render(
      <SSteps current={1}>
        <SStepsItem title="One" />
        <SStepsItem title="Two" />
      </SSteps>
    );

    const dots = container.querySelectorAll('.sw-steps__dot span');
    expect(dots[0]).toHaveTextContent('1');
    expect(dots[1]).toHaveTextContent('2');
  });
});
