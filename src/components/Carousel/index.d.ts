import type { DOMAttributes, ForwardRefExoticComponent, RefAttributes } from 'react';
import type Slider from 'react-slick';
import type { Settings } from 'react-slick';

declare const Carousel: ForwardRefExoticComponent<Settings & RefAttributes<Slider>> & {
  usePreventSwipeClicks: () => Required<Pick<DOMAttributes<HTMLElement>, 'onMouseDownCapture' | 'onClickCapture'>>;
};

export default Carousel;
