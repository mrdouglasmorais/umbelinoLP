import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Políticas",
  description:
    "Política de privacidade e cookies da página de anúncios da Umbelino Imóveis.",
};

const updated = "3 de dezembro de 2026";

export default function PoliciesPage() {
  return (
    <main id="conteudo" className="light-page min-h-screen">
      <article className="mx-auto grid max-w-[1100px] gap-12 px-5 pb-24 pt-32 md:grid-cols-[220px_1fr] md:px-8">
        <aside className="md:sticky md:top-28 md:self-start">
          <p className="text-xs uppercase tracking-[0.2em] text-[#145e5d]">Documento</p>
          <p className="mt-3 text-sm text-neutral-600">Atualizado em {updated}</p>
          <nav className="mt-6 hidden flex-col gap-2 text-sm md:flex">
            {[
              ["responsavel", "Responsável"],
              ["pagina", "Esta página"],
              ["dados", "Dados tratados"],
              ["anuncios", "Anúncios"],
              ["cookies", "Cookies"],
              ["direitos", "Seus direitos"],
              ["contato", "Contato"],
            ].map(([id, label]) => (
              <a key={id} href={`#${id}`} className="text-neutral-700 hover:text-black">
                {label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="max-w-2xl text-[1.05rem] leading-relaxed text-neutral-800">
          <p className="text-xs uppercase tracking-[0.22em] text-[#145e5d]">Políticas</p>
          <h1 className="display mt-3 text-5xl leading-[0.95] text-neutral-950 md:text-6xl">
            Privacidade nesta página de anúncios.
          </h1>
          <p className="mt-6">
            Esta política explica o que a página de campanhas da {site.name} faz com dados de navegação e como os anúncios são medidos.
          </p>

          <section id="responsavel" className="mt-12">
            <h2 className="display text-3xl text-neutral-950">Quem é o responsável</h2>
            <p className="mt-3">
              {site.name}, sob responsabilidade de {site.broker}, CRECI {site.creci}. Escritório na {site.addressLines[0]}, {site.addressLines[1]}, {site.addressLines[2]}.
            </p>
            <p className="mt-3">
              Contato de privacidade: <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> e telefone {site.phoneDisplay}.
            </p>
          </section>

          <section id="pagina" className="mt-12">
            <h2 className="display text-3xl text-neutral-950">O que é esta página</h2>
            <p className="mt-3">
              É uma página institucional de anúncios sobre imóveis de alto padrão em Itapema e região. Não há cadastro, checkout nem formulário. O contato segue para o WhatsApp ou para o site oficial {site.official.replace("https://", "")}.
            </p>
            <p className="mt-3">
              A rota de campanha recebe o nome do anúncio e o formato do criativo, registra a visita e abre o WhatsApp. Exemplo: /callback-campaingn/nome-da-campanha/video.
            </p>
          </section>

          <section id="dados" className="mt-12">
            <h2 className="display text-3xl text-neutral-950">Dados que podem ser tratados</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Página acessada, data e hora aproximadas, tipo de dispositivo e navegador.</li>
              <li>Endereço IP, tratado pelos parceiros de anúncio conforme a configuração deles.</li>
              <li>Nome e formato da campanha quando a URL os traz.</li>
              <li>O fato de você clicar em WhatsApp.</li>
              <li>A preferência de ter lido este aviso, guardada neste navegador.</li>
            </ul>
            <p className="mt-3">
              Mensagens enviadas no WhatsApp passam a ser tratadas também pela WhatsApp LLC / Meta, nas regras daquele aplicativo. Esta página não guarda o conteúdo da conversa.
            </p>
          </section>

          <section id="anuncios" className="mt-12">
            <h2 className="display text-3xl text-neutral-950">Medição de anúncios</h2>
            <p className="mt-3">
              Usamos cookies de anúncio para saber quais campanhas são visitadas e se a pessoa chama no WhatsApp. A finalidade é medir resultado e formar públicos, sem cadastro nesta página. A base é o legítimo interesse de aferir campanhas que você escolheu abrir, combinado com esta política. Você pode limitar anúncios nas preferências da sua conta e apagar cookies no navegador.
            </p>
            <p className="mt-3">
              Política da Meta:{" "}
              <a className="underline" href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">
                facebook.com/privacy/policy
              </a>
              . Preferências de anúncio:{" "}
              <a className="underline" href="https://www.facebook.com/adpreferences" target="_blank" rel="noopener noreferrer">
                facebook.com/adpreferences
              </a>
              .
            </p>
          </section>

          <section id="cookies" className="mt-12">
            <h2 className="display text-3xl text-neutral-950">Cookies</h2>
            <p className="mt-3">
              Parceiros de anúncio podem gravar cookies neste navegador. O aviso desta página guarda só a sua preferência de leitura, no próprio aparelho. Não usamos cookie de sessão próprio nem login.
            </p>
          </section>

          <section id="direitos" className="mt-12">
            <h2 className="display text-3xl text-neutral-950">Por quanto tempo, e os seus direitos</h2>
            <p className="mt-3">
              Esta página não mantém um banco de visitantes. Os registros de medição ficam com a Meta, pelo prazo definido na conta de anúncios e na política da Meta. A preferência do aviso permanece neste navegador até você limpar os dados do site.
            </p>
            <p className="mt-3">
              Pela LGPD, você pode pedir confirmação, acesso, correção, anonimização, eliminação, informação sobre compartilhamento e oposição ao tratamento. Envie o pedido para {site.email}. Se achar que um direito não foi atendido, pode procurar a Autoridade Nacional de Proteção de Dados.
            </p>
            <p className="mt-3">A página não é dirigida a crianças.</p>
          </section>

          <section id="contato" className="mt-12">
            <h2 className="display text-3xl text-neutral-950">Atualizações</h2>
            <p className="mt-3">
              Esta versão vale desde {updated}. Quando o texto mudar, a data no topo desta página muda junto.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
