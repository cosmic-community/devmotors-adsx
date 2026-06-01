import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Servico } from '@/types'

interface ServicoCardProps {
  servico: Servico
}

export default function ServicoCard({ servico }: ServicoCardProps) {
  const nome = getMetafieldValue(servico.metadata?.nome) || servico.title
  const descricao = getMetafieldValue(servico.metadata?.descricao)
  const preco = getMetafieldValue(servico.metadata?.preco)
  const tempo = getMetafieldValue(servico.metadata?.tempo_estimado)
  const imagem = servico.metadata?.imagem

  return (
    <Link
      href={`/servicos/${servico.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      {imagem?.imgix_url ? (
        <div className="aspect-[16/10] w-full overflow-hidden">
          <img
            src={`${imagem.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
            alt={nome}
            width={400}
            height={250}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="flex aspect-[16/10] w-full items-center justify-center bg-gray-100 text-4xl">🔧</div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-dark">{nome}</h3>
        {descricao && (
          <p className="mt-2 line-clamp-3 flex-1 text-sm text-gray-600">{descricao}</p>
        )}
        <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
          {preco && <span className="text-lg font-bold text-brand-600">{preco}</span>}
          {tempo && (
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {tempo}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}