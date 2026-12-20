function uniqueInOrder(iterable) {
  const arrs = [];

  for (const item of iterable) {
    if (arrs[arrs.length-1] !== item || arrs.length===0) {
      arrs.push(item);
    }
  }

  return arrs;
}
