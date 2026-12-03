import { Magnetic } from "@/components/Magnetic";

export default function NotFound() {
  return (
    <main id="conteudo" className="grid min-h-screen place-items-center bg-ink px-6 py-28 text-sand">
      <div className="max-w-lg">
        <p className="text-xs uppercase tracking-[0.22em] text-teal">404</p>
        <h1 className="display mt-4 text-5xl leading-none">Esta página não está no mapa.</h1>
        <Magnetic href="/" wiggle zoneClassName="mt-8">
          Voltar ao alto padrão
        </Magnetic>
      </div>
    </main>
  );
}
