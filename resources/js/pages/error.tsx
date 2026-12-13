import { Head, Link } from '@inertiajs/react';
import { Button } from '@mantine/core';
import React from 'react';
import { home } from '@/routes';

interface Props {
  error: {
    status: number;
    message: string;
  };
}

export default function Error({ error }: Props) {
  return (
    <>
      <Head title={`${error.status} ${error.message}`} />

      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-100 p-6 text-center dark:bg-gray-900">
        <h1 className="text-6xl font-semibold text-gray-800 dark:text-gray-200">
          {error.status}
        </h1>
        <p className="text-gray-600 dark:text-gray-400">{error.message}</p>
        <Button component={Link} href={home().url} variant="default">
          Go home
        </Button>
      </div>
    </>
  );
}
