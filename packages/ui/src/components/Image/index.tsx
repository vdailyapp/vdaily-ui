import React from 'react';
import { Image as AntdImage } from 'antd';
type Props<T = any> = React.ImgHTMLAttributes<T>;

export const Image = (props: Props) => {
  return <AntdImage {...props} />;
};
