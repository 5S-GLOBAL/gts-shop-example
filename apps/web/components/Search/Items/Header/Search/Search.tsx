import * as React from 'react';
import cx from 'clsx';

import classes from './Search.module.css';
import { CloseButton, Loader, TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { useInstantSearch, useSearchBox, UseSearchBoxProps } from 'react-instantsearch';

type Props = UseSearchBoxProps & {
  className?: string | undefined;
};

const Search: React.FC<Props> = ({ className, ...props }) => {
  const inputRef = React.useRef<HTMLInputElement>(null);

  const { query, refine } = useSearchBox(props);
  const { status } = useInstantSearch();
  const [inputValue, setInputValue] = React.useState(query);

  const isLoading = status === 'loading';

  const setQuery = (newQuery: string) => {
    setInputValue(newQuery);
    refine(newQuery);
  };

  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <TextInput
      ref={inputRef}
      className={cx(classes.root, className)}
      w={{ base: '100%', sm: '100%', md: '75%' }}
      variant="filled"
      placeholder="Название, категория или бренд"
      autoComplete="off"
      autoCorrect="off"
      autoCapitalize="off"
      spellCheck={false}
      rightSection={
        isLoading ? (
          <Loader
            type="dots"
            size={16}
          />
        ) : inputValue ? (
          <CloseButton onClick={handleClear} />
        ) : (
          <IconSearch size={18} />
        )
      }
      value={inputValue}
      onChange={(event) => setQuery(event.currentTarget.value)}
    />
  );
};

export default Search;
