import { useRouteError } from '@remix-run/react';
import config from '~/config.json';
import { Error } from '~/layouts/error';

export async function loader() {
  throw new Response(null, { status: 404, statusText: 'Not found' });
}

export const meta = () => {
  return [{ title: `${config.name} | 404` }];
};

export function ErrorBoundary() {
  const error = useRouteError();

  return <Error error={error} />;
}
