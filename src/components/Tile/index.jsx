import React from 'react';
import classNames from 'classnames';
import PropTypes from 'prop-types';
import useButtonProps from '../../hooks/useButtonProps';
import { expandDts } from '../../utils';
import './styles.css';

const baseClass = 'aui--tile';

const Tile = ({ className, title, imgLink, onClick, dts }) => {
  const tileClassNames = classNames(baseClass, className);
  const buttonProps = useButtonProps(onClick);

  return (
    <div className={tileClassNames} onClick={onClick} {...buttonProps} {...expandDts(dts)}>
      <div className={`${baseClass}-logo`}>{imgLink ? <img src={imgLink} alt="tile-logo" /> : ''}</div>
      <div className={`${baseClass}-title`}>{title}</div>
    </div>
  );
};

Tile.propTypes = {
  /**
   *  	Custom classnames
   */
  className: PropTypes.string,
  /**
   * 	Tile title
   */
  title: PropTypes.node,
  /**
   * 	Use Logo as a tile
   */
  imgLink: PropTypes.string,
  /**
   *  Custome onClick event
   */
  onClick: PropTypes.func,
  /**
   * 	Generate "data-test-selector" on the pill
   */
  dts: PropTypes.string,
};

export default Tile;
