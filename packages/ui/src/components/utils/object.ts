import { forOwn, isArray, isDate, isObject } from 'lodash';
export function flattenObject(obj: any): any {
  const result: any = {};

  function recurse(curr: object, key: string) {
    if (isObject(curr) && !isDate(curr)) {
      if (isArray(curr)) {
        if (curr.every((value) => !isObject(value))) {
          // Array contains only primitive data; assign as-is
          result[key] = curr;
        } else {
          // Array contains objects; index into elements
          curr.forEach((value, index) => {
            const newKey = key ? `${key}.${index}` : `${index}`;
            recurse(value, newKey);
          });
        }
      } else {
        // Regular object; recurse into properties
        forOwn(curr, (value, prop) => {
          const newKey = key ? `${key}.${prop}` : prop;
          recurse(value, newKey);
        });
      }
    } else {
      result[key] = curr;
    }
  }

  recurse(obj, '');
  return result;
}
