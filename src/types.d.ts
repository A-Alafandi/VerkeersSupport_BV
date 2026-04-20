import type React from 'react';
import type { HTMLAttributes } from 'react';

declare module 'react' {
    interface ImgHTMLAttributes<T> extends HTMLAttributes<T> {
        fetchPriority?: 'high' | 'low' | 'auto';
        fetchpriority?: 'high' | 'low' | 'auto';
    }
}

// If you need the global JSX namespace declaration:
declare namespace JSX {
    interface IntrinsicElements {
        link: React.DetailedHTMLProps<
            React.LinkHTMLAttributes<HTMLLinkElement>,
            HTMLLinkElement
        > & {
            fetchpriority?: 'high' | 'low' | 'auto';
        };
    }
}
