import { getDepoimentos } from '@/lib/cosmic'
import DepoimentoCard from '@/components/DepoimentoCard'

export const metadata = {
  title: 'Depoimentos — DevMotors',
  description: 'Veja o que nossos clientes dizem sobre os serviços da DevMotors.',
}

export default async function DepoimentosPage() {
  const depoimentos = await getDepoimentos()

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-dark">Depoimentos</h1>
        <p className="mt-3 text-gray-600">A opinião de quem confia no nosso trabalho</p>
      </div>

      {depoimentos.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {depoimentos.map((depoimento) => (
            <DepoimentoCard key={depoimento.id} depoimento={depoimento} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">Nenhum depoimento disponível no momento.</p>
      )}
    </div>
  )
}