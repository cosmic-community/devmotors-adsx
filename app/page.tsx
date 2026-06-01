import Link from 'next/link'
import { getServicos, getDepoimentos, getInformacao, getMetafieldValue } from '@/lib/cosmic'
import ServicoCard from '@/components/ServicoCard'
import DepoimentoCard from '@/components/DepoimentoCard'

export default async function HomePage() {
  const [servicos, depoimentos, info] = await Promise.all([
    getServicos(),
    getDepoimentos(),
    getInformacao(),
  ])

  const nomeOficina = info ? getMetafieldValue(info.metadata?.nome_oficina) || 'DevMotors' : 'DevMotors'
  const sobre = info ? getMetafieldValue(info.metadata?.sobre) : ''
  const telefone = info ? getMetafieldValue(info.metadata?.telefone) : ''
  const fachada = info?.metadata?.imagem_fachada

  const featuredServicos = servicos.slice(0, 3)
  const featuredDepoimentos = depoimentos.slice(0, 3)

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-dark text-white">
        {fachada?.imgix_url && (
          <img
            src={`${fachada.imgix_url}?w=2000&h=1200&fit=crop&auto=format,compress`}
            alt={nomeOficina}
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
        )}
        <div className="relative mx-auto max-w-6xl px-4 py-24 text-center md:py-32">
          <span className="inline-block rounded-full bg-brand-600/20 px-4 py-1 text-sm font-semibold text-brand-400">
            Oficina mecânica de confiança
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Cuidamos do seu carro <br className="hidden sm:block" />
            <span className="text-brand-500">como se fosse nosso</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
            {sobre || 'Serviços de manutenção e reparo com qualidade, agilidade e os melhores profissionais. Agende já o seu atendimento na ' + nomeOficina + '.'}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/servicos"
              className="rounded-lg bg-brand-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-700"
            >
              Ver Serviços
            </Link>
            {telefone && (
              <a
                href={`tel:${telefone.replace(/\s/g, '')}`}
                className="rounded-lg border border-white/30 px-8 py-3 font-semibold text-white transition-colors hover:bg-white/10"
              >
                Ligar Agora
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold text-dark">Nossos Serviços</h2>
          <p className="mt-3 text-gray-600">Tudo que o seu veículo precisa em um só lugar</p>
        </div>

        {featuredServicos.length > 0 ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredServicos.map((servico) => (
                <ServicoCard key={servico.id} servico={servico} />
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link
                href="/servicos"
                className="inline-block rounded-lg border border-brand-600 px-8 py-3 font-semibold text-brand-600 transition-colors hover:bg-brand-50"
              >
                Ver todos os serviços
              </Link>
            </div>
          </>
        ) : (
          <p className="text-center text-gray-500">Nenhum serviço disponível no momento.</p>
        )}
      </section>

      {/* Depoimentos */}
      {featuredDepoimentos.length > 0 && (
        <section className="bg-gray-50 py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-extrabold text-dark">O que dizem nossos clientes</h2>
              <p className="mt-3 text-gray-600">A satisfação de quem confia no nosso trabalho</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredDepoimentos.map((depoimento) => (
                <DepoimentoCard key={depoimento.id} depoimento={depoimento} />
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link
                href="/depoimentos"
                className="inline-block rounded-lg border border-brand-600 px-8 py-3 font-semibold text-brand-600 transition-colors hover:bg-brand-50"
              >
                Ver todos os depoimentos
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-brand-600 py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-extrabold">Pronto para cuidar do seu carro?</h2>
          <p className="mt-3 text-brand-100">Entre em contato e agende seu atendimento hoje mesmo.</p>
          <Link
            href="/sobre"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-3 font-semibold text-brand-600 transition-colors hover:bg-gray-100"
          >
            Fale Conosco
          </Link>
        </div>
      </section>
    </div>
  )
}