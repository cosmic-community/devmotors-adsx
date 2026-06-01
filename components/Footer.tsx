import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-200 bg-dark text-gray-300">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="flex items-center gap-2 text-xl font-extrabold text-white">
              <span className="text-brand-500">🔧</span> DevMotors
            </h3>
            <p className="mt-3 text-sm text-gray-400">
              Sua oficina de confiança. Cuidamos do seu carro com qualidade e dedicação.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Navegação</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-brand-500">Início</Link></li>
              <li><Link href="/servicos" className="hover:text-brand-500">Serviços</Link></li>
              <li><Link href="/depoimentos" className="hover:text-brand-500">Depoimentos</Link></li>
              <li><Link href="/sobre" className="hover:text-brand-500">Sobre</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Sobre nós</h4>
            <p className="text-sm text-gray-400">
              Equipe especializada e equipamentos modernos para o melhor cuidado do seu veículo.
            </p>
          </div>
        </div>
        <div className="mt-10 border-t border-dark-700 pt-6 text-center text-sm text-gray-500">
          © {year} DevMotors. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}