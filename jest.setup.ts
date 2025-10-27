import '@testing-library/jest-dom';
import React from 'react';

jest.mock('next/link', () => {
  const Link = React.forwardRef<HTMLAnchorElement, React.PropsWithChildren<{ href: string }>>((props, ref) => {
    const { href, children, ...rest } = props;
    return React.createElement('a', { ref, href, ...rest }, children);
  });
  Link.displayName = 'NextLinkMock';
  return {
    __esModule: true,
    default: Link
  };
});

if (!global.IntersectionObserver) {
  class MockIntersectionObserver {
    observe() {
      return null;
    }
    unobserve() {
      return null;
    }
    disconnect() {
      return null;
    }
    takeRecords() {
      return [];
    }
  }
  (global as any).IntersectionObserver = MockIntersectionObserver;
}
