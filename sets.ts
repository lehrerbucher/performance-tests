export function unique<T>(elements: Array<T>) {
  const result: Array<T> = [];
  for (const e of elements) {
    if (!result.includes(e)) {
      result.push(e);
    }
  }
  return result;
}

export function diff<T>(left: Array<T>, right: Array<T>) {
  const result = [];
  for (const l of left) {
    if (!right.includes(l)) {
      result.push(l);
    }
  }
  return result;
}
