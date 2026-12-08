import classnames from 'classnames';
import React from 'react';
import PropTypes from 'prop-types';
import { getButtonProps } from '../../../utils';
import './styles.css';

const BreadcrumbNode = ({ disabled = false, isLast, node, onClick }) => {
  const className = classnames('aui--breadcrumb-node', { 'aui--breadcrumb-node-link': !isLast });

  const onClickNode = () => {
    if (!isLast && !disabled) onClick(node.id);
  };

  const buttonProps = getButtonProps(isLast ? undefined : onClickNode, undefined, disabled);

  return (
    <div
      data-testid="breadcrumb-node-wrapper"
      className={className}
      onClick={onClickNode}
      aria-current={isLast ? 'page' : undefined}
      tabIndex={isLast && !disabled ? -1 : undefined}
      {...buttonProps}
    >
      {node.label}
    </div>
  );
};

BreadcrumbNode.propTypes = {
  disabled: PropTypes.bool,
  isLast: PropTypes.bool.isRequired,
  node: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    label: PropTypes.string.isRequired,
  }),
  onClick: PropTypes.func.isRequired,
};

export default BreadcrumbNode;
