// app/servicos/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getServico, getMetafieldValue } from '@/lib/cosmic'

export default async function ServicoDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const servico = await getServico(slug)

  if (!servico) {
    notFound()
  }

  const nome = getMetafieldValue(servico.metadata?.nome) || servico.title
  const descricao = getMetafieldValue(servico.metadata?.descricao)
  const preco = getMetafieldValue(servico.metadata?.preco)
  const tempo = getMetafieldValue(servico.metadata?.tempo_estimado)
  const imagem = servico.metadata?.imagem

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link href="/servicos" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700">
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Voltar para Serviços
      </Link>

      {imagem?.imgix_url && (
        <div className="mb-8 overflow-hidden rounded-2xl">
          <img
            src={`${imagem.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={nome}
            width={800}
            height={450}
            className="h-auto w-full object-cover"
          />
        </div>
      )}

      <h1 className="text-4xl font-extrabold text-dark">{nome}</h1>

      <div className="mt-6 flex flex-wrap gap-4">
        {preco && (
          <div className="rounded-xl bg-brand-50 px-5 py-3">
            <span className="block text-xs font-medium uppercase tracking-wider text-brand-600">Preço</span>
            <span className="text-xl font-bold text-brand-700">{preco}</span>
          </div>
        )}
        {tempo && (
          <div className="rounded-xl bg-gray-50 px-5 py-3">
            <span className="block text-xs font-medium uppercase tracking-wider text-gray-500">Tempo estimado</span>
            <span className="text-xl font-bold text-dark">{tempo}</span>
          </div>
        )}
      </div>

      {descricao && (
        <div className="mt-8 text-lg leading-relaxed text-gray-700">
          <p>{descricao}</p>
        </div>
      )}

      <div className="mt-12 rounded-2xl bg-dark p-8 text-center text-white">
        <h2 className="text-2xl font-bold">Interessado neste serviço?</h2>
        <p className="mt-2 text-gray-300">Entre em contato para agendar seu atendimento.</p>
        <Link
          href="/sobre"
          className="mt-6 inline-block rounded-lg bg-brand-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-700"
        >
          Fale Conosco
        </Link>
      </div>
    </div>
  )
}