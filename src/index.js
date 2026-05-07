'use strict';

const plugin = require('tailwindcss/plugin');
const { generateTokens } = require('./tokens');

/**
 * tailwind-fibonacci
 *
 * Adds Fibonacci-sequence spacing tokens to your Tailwind CSS project.
 *
 * Usage (tailwind.config.js):
 *   plugins: [require('tailwind-fibonacci')]
 *
 * With options:
 *   plugins: [require('tailwind-fibonacci')({ steps: 14, unit: 'rem' })]
 */
const fibonacciPlugin = plugin.withOptions(
  function (options = {}) {
    // No custom utilities to inject — tokens live in theme.spacing
    return function () {};
  },
  function (options = {}) {
    const { extend = true, ...tokenOptions } = options;
    const tokens = generateTokens(tokenOptions);

    if (extend) {
      return {
        theme: {
          extend: {
            spacing: tokens,
          },
        },
      };
    }

    return {
      theme: {
        spacing: tokens,
      },
    };
  }
);

module.exports = fibonacciPlugin;
