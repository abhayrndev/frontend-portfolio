export function groupBy(items, getKey) {
  return items.reduce((groups, item) => {
    const key = getKey(item);
    if (!Object.hasOwn(groups, key)) groups[key] = [];
    groups[key].push(item);
    return groups;
  }, {});
}
