import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-xs uppercase tracking-[0.28em] text-orchid">404</p>
      <h1 className="mt-3 font-display text-4xl">Esta página no existe</h1>
      <p className="mt-3 text-muted">Vuelve al inicio o entra a tu espacio HERORA.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-ink px-5 py-2.5 text-sm text-cream">
        Ir al inicio
      </Link>
    </Container>
  );
}
