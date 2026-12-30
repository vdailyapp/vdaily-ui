import * as fa5Icons from 'react-icons/fa';
import * as fa6Icons from 'react-icons/fa6';
import * as fcIcons from 'react-icons/fc';
import * as ioIcons from 'react-icons/io';
import * as luIcons from 'react-icons/lu';
import * as luxIcon from 'lucide-react';

const getAllIconNames = () =>
  Object.entries({
    default: luxIcon,
    lu: luIcons,
    fa6: fa6Icons,
    fc: fcIcons,
    fa5: fa5Icons,
    io: ioIcons,
  }).flatMap(([set, icons]) =>
    Object.keys(icons).map((icon) => `${icon}:${set}`),
  );

/** Every icon name. Importing this bundles all icon sets (about 5 MB), so keep it to icon pickers and docs. */
export const allIconName = getAllIconNames();
