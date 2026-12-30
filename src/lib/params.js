/** A value from the page's searchParams (?id=a&id=b gives a list: the first counts) */
export const textParam = value => (Array.isArray(value) ? value[0] : value) || '';
