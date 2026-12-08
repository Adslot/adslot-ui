import _ from 'lodash';
import React from 'react';
import Cropper from 'cropperjs';
import { render, screen, user } from 'testing';
import ImageCropper from '.';

it('should render with props', () => {
  render(
    <ImageCropper src="./test.png" alt="example" onCrop={jest.fn()} onCancel={jest.fn()} width={400} height={400} />
  );
  expect(screen.getByTestId('action-panel-wrapper')).toBeInTheDocument();
  expect(screen.getByTestId('action-panel-title')).toHaveTextContent('Image Upload');

  expect(screen.getByTestId('image-cropper')).toHaveStyle('width: 400px; height: 400px;');

  expect(screen.getByTestId('image-cropper-img')).toHaveAttribute('src', './test.png');
  expect(screen.getByTestId('image-cropper-img')).toHaveAttribute('alt', 'example');
});

it('should call onCrop when user upload button is clicked', async () => {
  const onCrop = jest.fn();
  render(<ImageCropper src="./test.png" onCrop={onCrop} onCancel={jest.fn()} />);

  await user.click(screen.getAllByTestId('button-wrapper')[1]);
  expect(onCrop).toHaveBeenCalledTimes(1);
});

it('should setAspectRatio of cropperRef', () => {
  const setAspectRadio = jest.fn();

  const TestComponent = ({ aspectRatio }) => {
    const cropperRef = React.useRef();
    React.useEffect(() => {
      cropperRef.current.getCropper().current.setAspectRatio = setAspectRadio;
    }, []);
    return (
      <ImageCropper ref={cropperRef} src="./test.png" onCrop={_.noop} onCancel={_.noop} aspectRatio={aspectRatio} />
    );
  };

  const view = render(<TestComponent aspectRatio={2} />);
  view.rerender(<TestComponent aspectRatio={3} />);
  expect(setAspectRadio).toHaveBeenCalledTimes(1);
  expect(setAspectRadio).toHaveBeenCalledWith(3);
});

it('should apply the initial aspectRatio to the cropper', () => {
  const ref = React.createRef();
  render(<ImageCropper ref={ref} src="./test.png" onCrop={_.noop} onCancel={_.noop} aspectRatio={16 / 9} />);
  expect(ref.current.getCropper().current.options.aspectRatio).toBe(16 / 9);
});

it('should use a free aspectRatio when none is provided', () => {
  const ref = React.createRef();
  render(<ImageCropper ref={ref} src="./test.png" onCrop={_.noop} onCancel={_.noop} />);
  expect(ref.current.getCropper().current.options.aspectRatio).toBeFalsy();
});

it('should destroy cropperRef if component will unmount', () => {
  const cropperDestroy = jest.fn();
  const TestComponent = ({ aspectRatio }) => {
    const cropperRef = React.useRef();
    React.useEffect(() => {
      cropperRef.current.getCropper().current.destroy = cropperDestroy;
    }, []);
    return (
      <ImageCropper ref={cropperRef} src="./test.png" onCrop={_.noop} onCancel={_.noop} aspectRatio={aspectRatio} />
    );
  };

  const view = render(<TestComponent />);
  view.unmount();
  expect(cropperDestroy).toHaveBeenCalledTimes(1);
});

it('should default to not saving and full size', () => {
  render(<ImageCropper src="./test.png" onCrop={jest.fn()} onCancel={jest.fn()} />);
  expect(screen.getAllByTestId('button-wrapper')[1]).toBeEnabled();
  expect(screen.getByTestId('image-cropper')).toHaveStyle('width: 100%; height: 100%;');
});

it('should replace the cropper image when src changes', () => {
  const replace = jest.spyOn(Cropper.prototype, 'replace').mockImplementation(_.noop);
  const view = render(<ImageCropper src="./test.png" onCrop={_.noop} onCancel={_.noop} />);
  expect(replace).not.toHaveBeenCalled();

  view.rerender(<ImageCropper src="./test-2.png" onCrop={_.noop} onCancel={_.noop} />);
  expect(replace).toHaveBeenCalledTimes(1);
  expect(replace).toHaveBeenCalledWith('./test-2.png');
});

it('should not replace the cropper image on mount when effects re-run', () => {
  const replace = jest.spyOn(Cropper.prototype, 'replace').mockImplementation(_.noop);
  render(
    <React.StrictMode>
      <ImageCropper src="./test.png" onCrop={_.noop} onCancel={_.noop} />
    </React.StrictMode>
  );
  expect(replace).not.toHaveBeenCalled();
});
