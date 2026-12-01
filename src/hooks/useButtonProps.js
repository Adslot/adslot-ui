import _ from 'lodash';

const useButtonProps = (onClick) => {
  if (!_.isFunction(onClick)) return {};

  const onKeyDown = (event) => {
    // ignore key events from child elements so nested controls don't re-trigger the parent
    if (event.target !== event.currentTarget) return;
    if (!_.includes(['Enter', ' '], event.key)) return;
    event.preventDefault();
    onClick(event);
  };

  return { role: 'button', tabIndex: 0, onKeyDown };
};

export default useButtonProps;
