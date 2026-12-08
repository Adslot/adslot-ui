import React from 'react';
import PropTypes from 'prop-types';
import { classSuffixHelper, getButtonProps } from '../../utils';
import invariant from '../../invariant';
import './styles.css';

const base64UrlPrefix = 'data:image/svg+xml;base64,';

const SvgSymbol = ({ classSuffixes = [], href = '', onClick, isCircle = false, 'aria-label': ariaLabel }) => {
  invariant(!(onClick && !ariaLabel), 'SvgSymbol: an aria-label is required when onClick is set.');

  let isEncoded = false;
  const suffixOptions = { clickable: onClick };
  const symbolBaseClass = 'aui--svg-symbol-component';
  const circleBaseClass = 'aui--svg-symbol-component-circle';

  const symbolClassesList = `${symbolBaseClass} ${classSuffixHelper({
    classSuffixes,
    suffixOptions,
    componentClass: symbolBaseClass,
  })}`;

  const circleClassesList = `${circleBaseClass} ${classSuffixHelper({
    classSuffixes,
    componentClass: circleBaseClass,
  })}`;

  if (href.indexOf(base64UrlPrefix) !== -1) {
    isEncoded = true;
  }

  const buttonProps = getButtonProps(onClick, ariaLabel);

  const symbol = isEncoded ? (
    <div data-testid="svg-symbol-wrapper" className={symbolClassesList} onClick={onClick} {...buttonProps}>
      <img data-testid="svg-symbol-img" src={href} alt="svg-symbol" />
    </div>
  ) : (
    <svg data-testid="svg-symbol-wrapper" className={symbolClassesList} onClick={onClick} {...buttonProps}>
      <use data-testid="svg-symbol-use" href={href} xlinkHref={href} />
    </svg>
  );

  return isCircle ? (
    <div data-testid="svg-symbol-is-circle" className={circleClassesList}>
      {symbol}
    </div>
  ) : (
    symbol
  );
};

SvgSymbol.propTypes = {
  classSuffixes: PropTypes.arrayOf(PropTypes.string.isRequired),
  /**
   * accept both file path and base64 encoded string
   */
  href: PropTypes.string,
  /**
   * accessible name of the symbol, required when `onClick` is set
   */
  'aria-label': PropTypes.string,
  onClick: PropTypes.func,
  isCircle: PropTypes.bool,
};

export default SvgSymbol;
