import _ from 'lodash';

import { FormConfig, FormType } from './Form.types';
import { flattenObject } from '../utils';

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
