import { Head, Link } from '@inertiajs/react';
import React from 'react';
import { Button } from '@/Components/ui/button';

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

      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-center text-foreground">
        <h1 className="text-6xl font-semibold">{error.status}</h1>
        <p className="text-muted-foreground">{error.message}</p>
        <Button asChild variant="outline">
          <Link href="/">Go home</Link>
        </Button>
      </div>
    </>
  );
}
