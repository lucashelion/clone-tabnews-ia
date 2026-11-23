import { Suspense } from "react";
import Confetti from "./confetti";

const TABNEWS_URL = "https://www.tabnews.com.br";

async function getTotalContents() {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?page=1&per_page=1&strategy=new`,
      {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalContents() {
  const total = await getTotalContents();

  if (total === null) {
    return (
      <span className="stat-label">
        Não foi possível carregar o total de conteúdos agora.
      </span>
    );
  }

  return (
    <>
      <strong className="stat-value">{total.toLocaleString("pt-BR")}</strong>
      <span className="stat-label">conteúdos publicados no TabNews</span>
    </>
  );
}

function TotalContentsFallback() {
  return (
    <>
      <strong className="stat-value" aria-hidden="true">
        …
      </strong>
      <span className="stat-label">Carregando total de conteúdos…</span>
    </>
  );
}

export default function Home() {
  return (
    <>
      <Confetti />
      <main>
        <section className="card">
          <span className="badge">🚧 EM CONSTRUÇÃO</span>
          <h1>TabNews</h1>
          <p className="lead">
            Estamos neste exato momento reconstruindo o TabNews, um lugar na
            internet para quem trabalha com tecnologia e precisa consumir
            conteúdos com valor concreto.
          </p>
          <div className="stat" aria-live="polite">
            <Suspense fallback={<TotalContentsFallback />}>
              <TotalContents />
            </Suspense>
          </div>
          <a
            className="primary"
            href={TABNEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visitar o TabNews oficial →
          </a>
        </section>
      </main>
    </>
  );
}
