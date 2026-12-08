import React from 'react';
import PropTypes from 'prop-types';
import type { PropTypesComponent } from './PropTypesComponent';

const Item = ({ label, ...rest }) => <span {...rest}>{label}</span>;
Item.propTypes = { label: PropTypes.string.isRequired };

const List = ({ count, title, ...rest }) => (
  <div title={title} {...rest}>
    {count}
  </div>
);
List.propTypes = { count: PropTypes.number, title: PropTypes.number };
List.Item = Item;

class Toggle extends React.Component {
  static readonly propTypes = { checked: PropTypes.bool };

  render() {
    return <span {...this.props} />;
  }
}

const Group = { Item };

const Labelled = ({ value }: { value: string }) => <span>{value}</span>;

const TypedList: PropTypesComponent<typeof List, React.ComponentPropsWithoutRef<'div'>> = List;
const TypedToggle: PropTypesComponent<typeof Toggle> = Toggle;
const TypedGroup: PropTypesComponent<typeof Group> = Group;
const TypedLabelled: PropTypesComponent<typeof Labelled> = Labelled;

export const cases = (
  <>
    <TypedList count={1} title={2} id="list" />
    <TypedList count={null} />
    {/* @ts-expect-error */}
    <TypedList count="1" />
    {/* @ts-expect-error */}
    <TypedList title="text" />
    {/* @ts-expect-error */}
    <TypedList unknown />
    <TypedList.Item label="item" />
    {/* @ts-expect-error */}
    <TypedList.Item label={1} />
    {/* @ts-expect-error */}
    <TypedList.Item />
    {/* @ts-expect-error */}
    <TypedList.Item label={null} />
    <TypedToggle checked />
    {/* @ts-expect-error */}
    <TypedToggle checked="yes" />
    <TypedGroup.Item label="item" />
    {/* @ts-expect-error */}
    <TypedGroup.Item label={1} />
    <TypedLabelled value="value" />
    {/* @ts-expect-error */}
    <TypedLabelled value={1} />
  </>
);
