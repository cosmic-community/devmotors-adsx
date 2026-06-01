import { getServicos } from '@/lib/cosmic'
import ServicoCard from '@/components/ServicoCard'

export const metadata = {
  title: 'Serviços — DevMotors',
  description: 'Conheça todos os serviços oferecidos pela DevMotors para o seu veículo.',
}

export default async function ServicosPage() {
  const servicos = await getServicos()

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-dark">Nossos Serviços</h1>
        <p className="mt-3 text-gray-600">Soluções completas para a manutenção do seu carro</p>
      </div>

      {servicos.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((servico) => (
            <ServicoCard key={servico.id} servico={servico} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">Nenhum serviço disponível no momento.</p>
      )}
    </div>
  )
}