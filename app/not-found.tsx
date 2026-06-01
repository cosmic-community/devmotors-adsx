import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <span className="text-6xl">🔧</span>
      <h1 className="mt-6 text-4xl font-extrabold text-dark">Página não encontrada</h1>
      <p className="mt-3 text-gray-600">A página que você procura não existe ou foi movida.</p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-lg bg-brand-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-700"
      >
        Voltar ao Início
      </Link>
    </div>
  )
}