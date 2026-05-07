export interface FibonacciPluginOptions {
  /**
   * Prefix for all generated tokens.
   * Default: "fib" → generates p-fib-8, gap-fib-21, etc.
   *
   * WARNING: Do not set to an empty string with semantic enabled — bare names
   * like "sm", "md", "lg" collide with Tailwind's built-in max-w-* utilities.
   */
  prefix?: string;

  /** Length unit for token values. Default: "px" */
  unit?: 'px' | 'rem';

  /**
   * Base font size in px for rem conversion.
   * Only used when unit is "rem". Default: 16
   */
  base?: number;

  /**
   * Number of Fibonacci steps to generate.
   * Sequence starts at 1: 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233...
   * Default: 12
   */
  steps?: number;

  /**
   * Include semantic aliases (fib-xs through fib-3xl).
   * Default: true
   */
  semantic?: boolean;

  /**
   * When true, extends Tailwind's default spacing scale.
   * When false, replaces it entirely with the Fibonacci scale.
   * Default: true
   */
  extend?: boolean;
}

declare const fibonacciPlugin: {
  (options?: FibonacciPluginOptions): object;
  __isOptionsFunction: true;
};

export = fibonacciPlugin;
