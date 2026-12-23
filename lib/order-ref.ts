export function orderNumber(id: string) {
  return `IDB-${id.slice(-8).toUpperCase()}`;
}

export function idSuffixFromNumber(input: string) {
  const match = input.trim().match(/^IDB-([A-Za-z0-9]{8})$/i);
  return match ? match[1].toLowerCase() : null;
}
