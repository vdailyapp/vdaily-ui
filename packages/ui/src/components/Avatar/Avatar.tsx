import cn from 'classnames';

import { Image } from '../Image';

type AvatarProps = {
  className?: string;
  src: string;
  title: string;
  [key: string]: unknown;
};

export const Avatar: React.FC<AvatarProps> = ({ src, className, title, ...rest }) => {
  return (
    <div
      className={cn(
        'border-border-100 relative cursor-pointer overflow-hidden rounded-full border',
        className,
      )}
      {...rest}
    >
      <Image alt={title} src={src} />
    </div>
  );
};
