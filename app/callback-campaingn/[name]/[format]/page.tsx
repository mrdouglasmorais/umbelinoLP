import type { Metadata } from "next";
import { CampaignRedirect } from "@/components/CampaignRedirect";
import { campaignFromParams, formatLabel, nameLabel } from "@/lib/site";

type Props = {
  params: Promise<{ name: string; format: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name, format } = await params;
  return {
    title: `${nameLabel(name)} · ${formatLabel(format)}`,
    description: `Campanha ${nameLabel(name)} em formato ${formatLabel(format)}. Imóveis de alto padrão em Itapema e região.`,
    robots: { index: false, follow: false },
  };
}

export default async function CampaignCallbackPage({ params }: Props) {
  const { name, format } = await params;
  return <CampaignRedirect campaign={campaignFromParams(name, format)} />;
}
