import type { FocusEventHandler, ForwardRefExoticComponent, ReactNode, RefAttributes } from 'react';

interface SearchProps {
  className?: string;
  debounceInterval?: number;
  disabled?: boolean;
  dts?: string;
  icons?: {
    search?: ReactNode;
    loader?: ReactNode;
    close?: ReactNode;
  };
  isLoading?: boolean;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  onChange?: (value: string) => void;
  onClear?: (value: string) => void;
  onSearch: (value: string) => void;
  placeholder?: string;
  searchOnEnter?: boolean;
  value?: string;
  showSearchButton?: boolean;
}

declare const Search: ForwardRefExoticComponent<SearchProps & RefAttributes<HTMLInputElement>>;

export default Search;
