import type { Metadata } from "next";
import Link from "next/link";
import { CampaignRedirect } from "@/components/CampaignRedirect";
import { campaignFromParams } from "@/lib/site";

type Props = {
  searchParams: Promise<{ name?: string | string[]; format?: string | string[] }>;
};

export const metadata: Metadata = {
  title: "Campanha",
  robots: { index: false, follow: false },
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function CampaignQueryPage({ searchParams }: Props) {
  const query = await searchParams;
  const name = first(query.name)?.trim();
  const format = first(query.format)?.trim();

  if (name && format) {
    return <CampaignRedirect campaign={campaignFromParams(name, format)} />;
  }

  return (
    <main id="conteudo" className="grid min-h-screen place-items-center bg-ink px-6 py-28 text-sand">
      <div className="max-w-xl">
        <p className="text-xs uppercase tracking-[0.22em] text-teal">Callback de campanha</p>
        <h1 className="display mt-4 text-5xl leading-none">Faltam nome e formato.</h1>
        <p className="mt-5 text-sand/80 leading-relaxed">
          A URL de anúncio precisa dos parâmetros <strong>name</strong> e <strong>format</strong>. Os dois jeitos abaixo registram a visita e abrem o WhatsApp.
        </p>
        <ul className="mt-6 space-y-3 text-sm text-sand/85">
          <li>
            <Link className="text-teal underline" href="/callback-campaingn/lancamento-meia-praia/video">
              /callback-campaingn/lancamento-meia-praia/video
            </Link>
          </li>
          <li>
            <Link className="text-teal underline" href="/callback-campaingn?name=lancamento-meia-praia&format=video">
              /callback-campaingn?name=lancamento-meia-praia&format=video
            </Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
