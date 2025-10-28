import type { Meta, StoryObj } from '@storybook/nextjs';

import { Codemirror } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Codemirror>;
type ComponentStory = StoryObj<typeof Codemirror>;

const meta: ComponentMeta = {
  title: 'UI/Input/Codemirror',
  component: Codemirror,
  tags: ['autodocs'],
};

export default meta;

export const JavaScript: ComponentStory = {
  args: {
    value: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10));`,
    onChange: (value) => console.log('JavaScript code changed:', value),
    language: 'javascript',
  },
};

export const Python: ComponentStory = {
  args: {
    value: `def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

print(fibonacci(10))`,
    onChange: (value) => console.log('Python code changed:', value),
    language: 'python',
  },
};

export const CPP: ComponentStory = {
  args: {
    value: `#include <iostream>
using namespace std;

int fibonacci(int n) {
    if (n <= 1) return n;
    return fibonacci(n-1) + fibonacci(n-2);
}

int main() {
    cout << fibonacci(10) << endl;
    return 0;
}`,
    onChange: (value) => console.log('C++ code changed:', value),
    language: 'cpp',
  },
};
