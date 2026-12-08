/**
 * 3D Mockup Editor - Type Definitions
 */

/**
 * Extended HTMLElement interface for Google's model-viewer web component.
 */
export interface ModelViewerElement extends HTMLElement {
  model?: {
    materials: Array<{
      pbrMetallicRoughness: {
        baseColorTexture: {
          setTexture: (texture: unknown) => void;
        };
      };
    }>;
  };
  createTexture: (url: string) => Promise<unknown>;
  cameraOrbit: string;
  cameraControls: boolean;
  src: string;
  jumpCameraToGoal?: () => void;
}
