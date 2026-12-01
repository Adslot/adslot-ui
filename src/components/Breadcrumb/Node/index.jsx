import classnames from 'classnames';
import React from 'react';
import PropTypes from 'prop-types';
import useButtonProps from '../../../hooks/useButtonProps';
import './styles.css';

const BreadcrumbNode = ({ isLast, node, onClick }) => {
  const className = classnames('aui--breadcrumb-node', { 'aui--breadcrumb-node-link': !isLast });

  const onClickNode = () => {
    if (!isLast) onClick(node.id);
  };

  const buttonProps = useButtonProps(isLast ? undefined : onClickNode);

  return (
    <div
      data-testid="breadcrumb-node-wrapper"
      className={className}
      onClick={onClickNode}
      aria-current={isLast ? 'page' : undefined}
      {...buttonProps}
    >
      {node.label}
    </div>
  );
};

BreadcrumbNode.propTypes = {
  isLast: PropTypes.bool.isRequired,
  node: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    label: PropTypes.string.isRequired,
  }),
  onClick: PropTypes.func.isRequired,
};

export default BreadcrumbNode;
