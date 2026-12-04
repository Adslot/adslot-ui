import React, { useImperativeHandle, forwardRef } from 'react';
import PropTypes from 'prop-types';
import _ from 'lodash';
import Cropper from 'cropperjs';
import Button from '../Button';
import ActionPanel from '../ActionPanel';
import 'cropperjs/dist/cropper.css';
import './styles.css';

// https://github.com/fengyuanchen/cropperjs/blob/v2/README.md
const defaultOptions = {
  dragMode: 'move',
  viewMode: 2,
  guides: false,
  movable: true,
  cropBoxMovable: true,
  cropBoxResizable: true,
  toggleDragModeOnDblclick: false,
};

const ImageCropper = forwardRef(
  ({ title, src, alt, onCancel, onCrop, width, height, aspectRatio, isSaving, dts }, ref) => {
    const cropperRef = React.useRef();
    const imageRef = React.useRef();
    const prevSrcRef = React.useRef(src);

    React.useEffect(() => {
      cropperRef.current = new Cropper(imageRef.current, defaultOptions);

      return () => {
        cropperRef.current.destroy();
      };
    }, []);

    React.useEffect(() => {
      if (!cropperRef.current) return;
      cropperRef.current.setAspectRatio(aspectRatio);
    }, [cropperRef, aspectRatio]);

    React.useEffect(() => {
      if (_.isEqual(prevSrcRef.current, src)) return;
      prevSrcRef.current = src;
      cropperRef.current?.replace(src);
    }, [src]);

    useImperativeHandle(ref, () => ({
      getCropper: () => cropperRef,
    }));

    const uploadButton = (
      <Button
        color="primary"
        onClick={() => onCrop(cropperRef.current.getData())}
        isLoading={isSaving}
        variant="inverse"
      >
        Upload
      </Button>
    );

    return (
      <ActionPanel title={title} onClose={onCancel} actionButton={uploadButton} dts={dts}>
        <div
          data-testid="image-cropper"
          className="image-cropper"
          style={{ width: width || '100%', height: height || '100%' }}
        >
          <img data-testid="image-cropper-img" src={src} ref={imageRef} alt={alt} />
        </div>
      </ActionPanel>
    );
  }
);

ImageCropper.propTypes = {
  /**
   * The heading of the panel the cropper is shown in.
   */
  title: PropTypes.string,
  /**
   * The URL of the image to crop.
   */
  src: PropTypes.string.isRequired,
  /**
   * Alternative text for the image.
   */
  alt: PropTypes.string,
  /**
   * Called when the Upload button is clicked.
   * @param {object} data - the crop area from cropperjs `getData()`, with `x`, `y`, `width`, `height`, `rotate`, `scaleX` and `scaleY`
   */
  onCrop: PropTypes.func.isRequired,
  /**
   * Called when the panel is closed without uploading.
   */
  onCancel: PropTypes.func.isRequired,
  /**
   * Width of the cropping area in pixels. Fills its container when not set.
   */
  width: PropTypes.number,
  /**
   * Height of the cropping area in pixels. Fills its container when not set.
   */
  height: PropTypes.number,
  /**
   * Fixes the crop box to this width-to-height ratio, such as `16 / 9`.
   * The crop box can take any shape when not set.
   */
  aspectRatio: PropTypes.number,
  /**
   * Shows a spinner on the Upload button and disables it.
   */
  isSaving: PropTypes.bool,
  /**
   * Adds `data-test-selector` to the panel.
   */
  dts: PropTypes.string,
};

ImageCropper.defaultProps = {
  title: 'Image Upload',
  isSaving: false,
};

export default ImageCropper;
