import _ from 'lodash';

import { FormType } from './Form.types';
import { FormConfig } from './FormSchema';
function flattenObject(obj) {
  const result = {};

  function recurse(curr, key) {
    if (_.isObject(curr) && !_.isDate(curr)) {
      if (_.isArray(curr)) {
        if (curr.every((value) => !_.isObject(value))) {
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
        _.forOwn(curr, (value, prop) => {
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

export function generateFormConfig(init: Record<string, any>, prefix?: string): FormConfig[] {
  const jsonData = flattenObject(init);
  const formConfig: FormConfig[] = [];

  for (const [key, value] of Object.entries(jsonData)) {
    const fieldConfig: FormConfig = {
      label: prefix ? `${prefix}.${key}` : key,
      name: prefix ? `${prefix}.${key}` : key,
      defaultValue: value,
    };

    switch (typeof value) {
      case 'string':
        fieldConfig.type = FormType.Text;
        break;
      case 'number':
        fieldConfig.type = FormType.Number;
        break;
      case 'boolean':
        fieldConfig.type = FormType.Switch;
        break;
      default:
        if (Array.isArray(value)) {
          fieldConfig.type = FormType.Text;
        } else if (typeof value === 'object') {
          formConfig.push(...generateFormConfig(value));
          continue; // Skip adding fieldConfig for nested objects
        }
    }

    formConfig.push(fieldConfig);
  }

  return formConfig;
}

const jsonData = {
  title: {
    text: 'Stacked Line',
  },
  tooltip: {
    trigger: 'axis',
  },
  legend: {
    data: ['Email', 'Union Ads', 'Video Ads', 'Direct', 'Search Engine'],
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true,
  },
  toolbox: {
    feature: {
      saveAsImage: {},
    },
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
  yAxis: {
    type: 'value',
  },
  series: [
    {
      name: 'Email',
      type: 'line',
      stack: 'Total',
      data: [120, 132, 101, 134, 90, 230, 210],
    },
    {
      name: 'Union Ads',
      type: 'line',
      stack: 'Total',
      data: [220, 182, 191, 234, 290, 330, 310],
    },
    {
      name: 'Video Ads',
      type: 'line',
      stack: 'Total',
      data: [150, 232, 201, 154, 190, 330, 410],
    },
    {
      name: 'Direct',
      type: 'line',
      stack: 'Total',
      data: [320, 332, 301, 334, 390, 330, 320],
    },
    {
      name: 'Search Engine',
      type: 'line',
      stack: 'Total',
      data: [820, 932, 901, 934, 1290, 1330, 1320],
    },
  ],
};

// export const exampleFormConfig = generateFormConfig(jsonData);
export const exampleFormConfig = generateFormConfig(jsonData);
// console.log(exampleFormConfig, flattenObject(jsonData));
