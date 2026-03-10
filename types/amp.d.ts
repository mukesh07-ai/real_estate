// AMP component type declarations
declare namespace JSX {
  interface IntrinsicElements {
    'amp-ad': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        width?: string
        height?: string
        type?: string
        'data-ad-client'?: string
        'data-ad-slot'?: string
        'data-auto-format'?: string
        'data-full-width'?: string
      },
      HTMLElement
    >
  }
}

declare global {
  namespace React {
    interface HTMLAttributes<T> {
      overflow?: string
    }
  }
}

export {}
