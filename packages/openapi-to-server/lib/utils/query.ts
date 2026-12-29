type UrlValue = string | number | boolean | null | undefined;
export type Params = Record<string, UrlValue>;
export type Query = Record<string, UrlValue>;
export type Body = Record<string, string | number | Date | boolean | object>;
export type Payload = {
  query?: Query;
  params?: Params;
  body?: Body;
};

const isPresent = (entry: [string, UrlValue]): entry is [string, NonNullable<UrlValue>] =>
  entry[1] !== null && entry[1] !== undefined;

export function addPathParams(url: string, params: Params): string {
  return Object.entries(params)
    .filter(isPresent)
    .reduce((acc, [key, value]) => acc.replace(`{${key}}`, encodeURIComponent(value)), url);
}

export function addQueryParams(url: string, query: Query): string {
  const queryStr = Object.entries(query)
    .filter(isPresent)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&');
  return queryStr ? `${url}?${queryStr}` : url;
}

// The generated client passes the whole request, but the URL does not depend on its body type.
type UrlPayload = Pick<Payload, 'params' | 'query'> & { body?: unknown };

export const createUrl = (pattern: string, { params = {}, query = {} }: UrlPayload = {}): string => {
  return addQueryParams(addPathParams(pattern, params ?? {}), query ?? {});
};
