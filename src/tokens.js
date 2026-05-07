'use strict';

function generateFibonacci(count) {
  const result = [];
  let a = 1, b = 2;
  while (result.length < count) {
    result.push(a);
    [a, b] = [b, a + b];
  }
  return result;
}

function toValue(n, unit, base) {
  if (unit === 'rem') {
    const val = n / base;
    // Trim unnecessary trailing zeros
    return `${parseFloat(val.toFixed(6))}rem`;
  }
  return `${n}px`;
}

// Semantic aliases: index into the generated sequence
const SEMANTIC = [
  { name: 'xs',  index: 3  }, // fib-5
  { name: 'sm',  index: 4  }, // fib-8
  { name: 'md',  index: 6  }, // fib-21
  { name: 'lg',  index: 7  }, // fib-34
  { name: 'xl',  index: 8  }, // fib-55
  { name: '2xl', index: 9  }, // fib-89
  { name: '3xl', index: 10 }, // fib-144
];

function generateTokens(options = {}) {
  const {
    prefix   = 'fib',
    unit     = 'px',
    base     = 16,
    steps    = 12,
    semantic = true,
  } = options;

  if (prefix === '' && semantic) {
    console.warn(
      '[tailwind-fibonacci] Using an empty prefix with semantic aliases enabled will ' +
      'generate spacing tokens named "xs", "sm", "md", etc. These collide with ' +
      "Tailwind's built-in max-w-sm / max-w-lg utilities. Set prefix to a non-empty " +
      'string (default: "fib") or disable semantic aliases.'
    );
  }

  const numbers = generateFibonacci(steps);
  const tokens = {};

  numbers.forEach(n => {
    tokens[`${prefix}-${n}`] = toValue(n, unit, base);
  });

  if (semantic) {
    SEMANTIC.forEach(({ name, index }) => {
      const n = numbers[index];
      if (n !== undefined) {
        tokens[`${prefix}-${name}`] = toValue(n, unit, base);
      }
    });
  }

  return tokens;
}

module.exports = { generateFibonacci, generateTokens };
