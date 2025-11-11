import * as React from 'react';
import cx from 'clsx';

import classes from './Logo.module.css';
import Link from 'next/link';
import Image from 'next/image';

type Props = React.PropsWithChildren<{
  className?: string | undefined;
}>;

const Logo: React.FC<Props> = ({ className }) => {
  return (
    <Link
      className={cx(classes.root, className)}
      href="/"
    >
      <Image
        src="/logo.svg"
        alt="Trezzy"
        fill
      />
    </Link>
  );
};

export default Logo;
