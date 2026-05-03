import classNames from 'classnames';
import { type FC } from 'react';

type Props = {
  className?: string;
};

const ClearFormatIcon: FC<Props> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={classNames('icon icon-tabler icons-tabler-outline icon-tabler-clear-formatting', className)}
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M17 15l4 4m0-4l-4 4M7 6V5h11v1M7 19h4m2-14L9 19" />
    </svg>
  );
};

export default ClearFormatIcon;
