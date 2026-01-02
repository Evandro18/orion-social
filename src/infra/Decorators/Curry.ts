/**
 * Generic curry function that takes a function with a first parameter
 * and returns a curried function where the first parameter is bound first
 */
export function curry<FirstParam, RestArgs extends any[], Return>(
  fn: (firstParam: FirstParam, ...restArgs: RestArgs) => Return
): (firstParam: FirstParam) => (...restArgs: RestArgs) => Return {
  return (firstParam: FirstParam) => {
    return (...restArgs: RestArgs) => {
      return fn(firstParam, ...restArgs);
    };
  };
}

