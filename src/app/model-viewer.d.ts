/**
 * Types the model-viewer web component for JSX.
 */
import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type { ModelViewerElement } from './types';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': DetailedHTMLProps<
        HTMLAttributes<ModelViewerElement> & {
          src?: string;
          'camera-controls'?: boolean;
          'camera-orbit'?: string;
          'shadow-intensity'?: string;
        },
        ModelViewerElement
      >;
    }
  }
}
