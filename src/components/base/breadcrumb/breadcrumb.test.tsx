import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import SBreadcrumb from './breadcrumb';
import SBreadcrumbItem from '../breadcrumb-item/breadcrumb-item';

describe('SBreadcrumb', () => {
  it('renders the items', () => {
    render(
      <SBreadcrumb>
        <SBreadcrumbItem to="/">Home</SBreadcrumbItem>
        <SBreadcrumbItem>Details</SBreadcrumbItem>
      </SBreadcrumb>
    );

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Details')).toBeInTheDocument();
    expect(document.querySelector('.sw-breadcrumb__link')).toHaveAttribute('href', '/');
  });

  it('uses the separator of the breadcrumb', () => {
    const { container } = render(
      <SBreadcrumb separator=">">
        <SBreadcrumbItem>Home</SBreadcrumbItem>
      </SBreadcrumb>
    );

    expect(container.querySelector('.sw-breadcrumb__separator')).toHaveTextContent('>');
  });

  it('lets an item override the separator', () => {
    const { container } = render(
      <SBreadcrumb separator=">">
        <SBreadcrumbItem separator="/">Home</SBreadcrumbItem>
      </SBreadcrumb>
    );

    expect(container.querySelector('.sw-breadcrumb__separator')).toHaveTextContent('/');
  });
});
