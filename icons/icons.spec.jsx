import React from 'react';
import _ from 'lodash';
import { render, screen } from 'testing';
import * as Icons from './src/react';

const { Adunit } = Icons;

const mountAllIcons = () => {
  render(
    <>
      {_.map(Icons, (Icon, name) => (
        <Icon key={name} data-testid={name} />
      ))}
    </>
  );
  return _.map(_.keys(Icons), (name) => screen.getByTestId(name));
};

describe('generated icons', () => {
  it('renders a 16px svg-icon by default', () => {
    render(<Adunit data-testid="icon" />);

    const icon = screen.getByTestId('icon');
    expect(icon.tagName).toBe('svg');
    expect(icon).toHaveClass('svg-icon');
    expect(icon).toHaveAttribute('width', '16');
    expect(icon).toHaveAttribute('height', '16');
  });

  it('maps size to width and height and merges className', () => {
    render(<Adunit data-testid="icon" size={32} className="custom" />);

    const icon = screen.getByTestId('icon');
    expect(icon).toHaveClass('svg-icon', 'custom');
    expect(icon).toHaveAttribute('width', '32');
    expect(icon).toHaveAttribute('height', '32');
  });

  it('fills recoloured shapes with currentColor and sets color on the svg', () => {
    render(<Adunit data-testid="icon" color="red" />);

    const icon = screen.getByTestId('icon');
    expect(icon).toHaveAttribute('color', 'red');
    expect(icon.querySelector('path')).toHaveAttribute('fill', 'currentColor');
  });

  it('forwards refs to the svg element', () => {
    const ref = React.createRef();
    render(<Adunit ref={ref} data-testid="icon" />);

    expect(ref.current).toBe(screen.getByTestId('icon'));
  });

  it('gives every icon a display name matching its export name', () => {
    _.forEach(Icons, (Icon, name) => {
      expect(Icon.displayName).toBe(name);
    });
  });

  it('only references ids defined in the same icon, and ids are unique across icons', () => {
    const svgs = mountAllIcons();

    const ids = _.flatMap(svgs, (svg) => _.map(svg.querySelectorAll('[id]'), 'id'));
    expect(_.uniq(ids)).toEqual(ids);

    _.forEach(svgs, (svg) => {
      _.forEach(svg.querySelectorAll('*'), (element) => {
        _.forEach(element.attributes, ({ value }) => {
          _.forEach([...value.matchAll(/url\(#([^)]+)\)/g)], ([, id]) => {
            expect(svg.querySelector(`[id="${id}"]`)).not.toBeNull();
          });
        });
      });
    });
  });

  it('paints only with none, a url reference or a valid colour', () => {
    const probe = document.createElement('span');
    const isColour = (value) => {
      probe.style.color = '';
      probe.style.color = value;
      return probe.style.color !== '';
    };
    const paints = _.flatMap(mountAllIcons(), (svg) =>
      _.flatMap(svg.querySelectorAll('[fill], [stroke]'), (element) =>
        _.compact([element.getAttribute('fill'), element.getAttribute('stroke')])
      )
    );

    expect(_.reject(paints, (paint) => paint === 'none' || /^url\(#[^)]+\)$/.test(paint) || isColour(paint))).toEqual(
      []
    );
  });

  it('leaves the accessible name to the consumer', () => {
    mountAllIcons();

    expect(_.map(document.querySelectorAll('title'), 'textContent')).toEqual([]);
  });
});
