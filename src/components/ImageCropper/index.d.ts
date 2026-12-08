import type { ForwardRefExoticComponent, MouseEventHandler, MutableRefObject, RefAttributes } from 'react';
import type Cropper from 'cropperjs';

interface ImageCropperProps {
  title?: string;
  src: string;
  alt?: string;
  onCrop: (data: Cropper.Data) => void;
  onCancel: MouseEventHandler<HTMLButtonElement>;
  width?: number;
  height?: number;
  aspectRatio?: number;
  isSaving?: boolean;
  dts?: string;
}

interface ImageCropperHandle {
  getCropper: () => MutableRefObject<Cropper>;
}

declare const ImageCropper: ForwardRefExoticComponent<ImageCropperProps & RefAttributes<ImageCropperHandle>>;

export default ImageCropper;
