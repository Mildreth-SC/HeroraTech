import Link from "next/link";
import { postCommunity } from "@/app/actions";
import { listCommunityFeed, requireOnboarded } from "@/lib/account";

export default async function ComunidadPage() {
  const { account } = await requireOnboarded();
  const feed = await listCommunityFeed();

  return (
    <div>
      <h1 className="text-2xl font-semibold">Comunidad</h1>
      <p className="mt-1 text-sm text-muted">
        Publica un bloqueo, un hallazgo o una pregunta. Lo ven talento y empresas de HERORA.
      </p>
      <form action={postCommunity} className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
        <textarea
          required
          name="body"
          rows={3}
          maxLength={500}
          placeholder="Ej: Terminé SQL y busco con quién revisar un GROUP BY de ventas de camarón."
          className="w-full rounded-xl border border-ink/15 px-3 py-2 text-sm"
        />
        <button className="mt-3 rounded-full bg-brand px-4 py-2 text-sm font-medium text-white">Publicar</button>
      </form>
      <div className="mt-6 space-y-3">
        {feed.map((p) => (
          <article key={p.id} className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold">{p.author}</p>
            <p className="mt-2 text-sm leading-6">{p.body}</p>
            <p className="mt-2 text-xs text-muted">{new Date(p.at).toLocaleString("es-EC")}</p>
          </article>
        ))}
        {feed.length === 0 ? (
          <p className="text-sm text-muted">
            Sé la primera en publicar. Mientras, puedes{" "}
            <Link href="/dashboard/mentorias" className="text-brand">
              pedir una mentora
            </Link>
            .
          </p>
        ) : null}
      </div>
      {account.communityPosts.length > 0 ? (
        <p className="mt-6 text-xs text-muted">Tus publicaciones: {account.communityPosts.length}</p>
      ) : null}
    </div>
  );
}
