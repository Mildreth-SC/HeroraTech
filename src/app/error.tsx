"use client";

import { Container } from "@/components/ui";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container className="py-24 text-center">
      <h1 className="font-display text-4xl">Algo salió mal</h1>
      <p className="mt-3 text-muted">Inténtalo de nuevo. Si persiste, recarga la página.</p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-full bg-ink px-5 py-2.5 text-sm text-cream"
      >
        Reintentar
      </button>
    </Container>
  );
}
