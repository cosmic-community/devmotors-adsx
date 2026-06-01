import StarRating from '@/components/StarRating'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Depoimento } from '@/types'

interface DepoimentoCardProps {
  depoimento: Depoimento
}

export default function DepoimentoCard({ depoimento }: DepoimentoCardProps) {
  const nome = getMetafieldValue(depoimento.metadata?.nome_cliente) || depoimento.title
  const comentario = getMetafieldValue(depoimento.metadata?.comentario)
  const foto = depoimento.metadata?.foto
  const avaliacaoRaw = getMetafieldValue(depoimento.metadata?.avaliacao)
  const avaliacao = avaliacaoRaw ? parseFloat(avaliacaoRaw) : 0

  return (
    <div className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {avaliacao > 0 && <StarRating rating={avaliacao} />}
      {comentario && (
        <p className="mt-4 flex-1 text-gray-700">&ldquo;{comentario}&rdquo;</p>
      )}
      <div className="mt-6 flex items-center gap-3">
        {foto?.imgix_url ? (
          <img
            src={`${foto.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
            alt={nome}
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-600">
            {nome.charAt(0).toUpperCase()}
          </div>
        )}
        <span className="font-semibold text-dark">{nome}</span>
      </div>
    </div>
  )
}