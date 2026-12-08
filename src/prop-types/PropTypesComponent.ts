import type { ComponentClass, JSXElementConstructor } from 'react';
import type { InferProps } from 'prop-types';

type PropTypesProps<C> = C extends { propTypes: infer T extends object }
  ? InferProps<T>
  : C extends JSXElementConstructor<infer P>
    ? P
    : unknown;

type Props<C, RestProps> = PropTypesProps<C> & Omit<RestProps, keyof PropTypesProps<C>>;

type Statics<C> = {
  [K in keyof C as K extends 'propTypes' ? never : K]: C[K] extends { propTypes: object }
    ? PropTypesComponent<C[K]>
    : C[K];
};

export type PropTypesComponent<C, RestProps = unknown> = (C extends abstract new (...args: never) => unknown
  ? ComponentClass<Props<C, RestProps>>
  : C extends (...args: never) => infer R
    ? (props: Props<C, RestProps>) => R
    : unknown) &
  Statics<C>;
