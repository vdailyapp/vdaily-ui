'use client';
import { Button, FormSchema, FormType, generateFormConfig } from '@vdailyapp/ui';

import { getAppLayout } from '@/components/layouts/AppLayout';
import { NextPageWithLayout } from '@/types';

import '@vdailyapp/ui/styles.css';

// const jsonData = {
//   title: {
//     text: 'Stacked Line',
//   },
//   tooltip: {
//     trigger: 'axis',
//   },
//   legend: {
//     data: ['Email', 'Union Ads', 'Video Ads', 'Direct', 'Search Engine'],
//   },
//   grid: {
//     left: '3%',
//     right: '4%',
//     bottom: '3%',
//     containLabel: true,
//   },
//   toolbox: {
//     feature: {
//       saveAsImage: {},
//     },
//   },
//   xAxis: {
//     type: 'category',
//     boundaryGap: false,
//     data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
//   },
//   yAxis: {
//     type: 'value',
//   },
//   series: [
//     {
//       name: 'Email',
//       type: 'line',
//       stack: 'Total',
//       data: [120, 132, 101, 134, 90, 230, 210],
//     },
//     {
//       name: 'Union Ads',
//       type: 'line',
//       stack: 'Total',
//       data: [220, 182, 191, 234, 290, 330, 310],
//     },
//     {
//       name: 'Video Ads',
//       type: 'line',
//       stack: 'Total',
//       data: [150, 232, 201, 154, 190, 330, 410],
//     },
//     {
//       name: 'Direct',
//       type: 'line',
//       stack: 'Total',
//       data: [320, 332, 301, 334, 390, 330, 320],
//     },
//     {
//       name: 'Search Engine',
//       type: 'line',
//       stack: 'Total',
//       data: [820, 932, 901, 934, 1290, 1330, 1320],
//     },
//   ],
// };

// export const exampleFormConfig = generateFormConfig(jsonData);
// export const exampleFormConfig = generateFormConfig(jsonData);
// console.log(exampleFormConfig, flattenObject(jsonData));

const Home: NextPageWithLayout = () => {
  return (
    <div className="flex h-full w-full items-center justify-center dark:bg-gray-700 dark:text-gray-100">
      {/* <FormSchema
        layout="vertical"
        // onChange={(data, form) => {
        //   form?.setValue('result', data?.a + data?.b);
        // }}

        onSubmit={(data) => {
          console.log('form data', data);
        }}
        config={exampleFormConfig}
        // config={[
        //   {
        //     name: 'a',
        //     type: FormType.Text,
        //     label: 'A',
        //   },
        //   {
        //     name: 'b',
        //     type: FormType.Text,
        //     label: 'B',
        //   },
        //   {
        //     name: 'result',
        //     type: FormType.Text,
        //     label: 'Result',
        //     depsFields: ['a', 'b'],
        //     onChange: (value, methods) => {
        //       console.log('onChange', value);
        //     },
        //     onDepsChange: (value) => {
        //       return value.a + value.b;
        //     },
        //   },
        // ]}
      ></FormSchema> */}

      <Button>Click me</Button>

      <FormSchema
        layout="vertical"
        onSubmit={(data) => {
          console.log('form data semibold', data);
        }}
        config={[
          {
            name: 'a.age',
            type: FormType.Text,
            label: 'A',
          },
          {
            name: 'a.name',
            type: FormType.Text,
            label: 'B',
          },
          {
            name: 'result',
            type: FormType.Text,
            label: 'Result',
            depsFields: ['a', 'b'],
            onChange: (value, methods) => {
              console.log('onChange', value);
            },
            onDepsChange: (value) => {
              return 100;
            },
          },
        ]}
      ></FormSchema>
    </div>
  );
};

Home.getLayout = getAppLayout;

export default Home;
