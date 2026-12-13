type Method = 'get' | 'post' | 'put' | 'patch' | 'delete';

export type RouteDefinition<M extends Method = Method> = {
  url: string;
  method: M;
};

export type RouteFormDefinition<M extends Method = Method> = {
  action: string;
  method: M;
};

export type RouteQueryOptions = {
  query?: Record<string, string | number | boolean | null | undefined>;
};

type Param = string | number | { id: string | number };

export type RouteArguments =
  | Param
  | Param[]
  | Record<string, Param>
  | undefined;

export type Route<M extends Method = Method> = {
  (args?: RouteArguments, options?: RouteQueryOptions): RouteDefinition<M>;
  url: (args?: RouteArguments, options?: RouteQueryOptions) => string;
  form: (
    args?: RouteArguments,
    options?: RouteQueryOptions,
  ) => RouteFormDefinition<M>;
  definition: RouteDefinition<M>;
};

function withQuery(path: string, options?: RouteQueryOptions): string {
  const params = new URLSearchParams();

  Object.entries(options?.query ?? {}).forEach(([key, value]) => {
    if (value === null || value === undefined) {
      return;
    }

    params.set(
      key,
      value === true ? '1' : value === false ? '0' : String(value),
    );
  });

  const query = params.toString();

  return query ? `${path}?${query}` : path;
}

function paramValue(param: Param): string {
  return encodeURIComponent(
    String(typeof param === 'object' ? param.id : param),
  );
}

function withParams(path: string, args?: RouteArguments): string {
  const names = [...path.matchAll(/\{(\w+)\}/g)].map((match) => match[1]);

  if (names.length === 0 || args === undefined) {
    return path;
  }

  const values: Record<string, Param> =
    Array.isArray(args) ||
    typeof args !== 'object' ||
    (names.length === 1 && 'id' in args && !(names[0] in args))
      ? Object.fromEntries(
          (Array.isArray(args) ? args : [args as Param]).map((value, i) => [
            names[i],
            value,
          ]),
        )
      : (args as Record<string, Param>);

  return names.reduce((url, name) => {
    if (values[name] === undefined) {
      throw new Error(`The route ${path} needs a "${name}" parameter.`);
    }

    return url.replace(`{${name}}`, paramValue(values[name]));
  }, path);
}

export function route<M extends Method>(method: M, path: string): Route<M> {
  const url = (args?: RouteArguments, options?: RouteQueryOptions) =>
    withQuery(withParams(path, args), options);

  return Object.assign(
    (
      args?: RouteArguments,
      options?: RouteQueryOptions,
    ): RouteDefinition<M> => ({
      url: url(args, options),
      method,
    }),
    {
      url,
      form: (
        args?: RouteArguments,
        options?: RouteQueryOptions,
      ): RouteFormDefinition<M> => ({
        action: url(args, options),
        method,
      }),
      definition: { url: path, method },
    },
  );
}
