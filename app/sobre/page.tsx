import { getInformacao, getMetafieldValue } from '@/lib/cosmic'

export const metadata = {
  title: 'Sobre & Contato — DevMotors',
  description: 'Saiba mais sobre a DevMotors e entre em contato conosco.',
}

export default async function SobrePage() {
  const info = await getInformacao()

  if (!info) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-4xl font-extrabold text-dark">Sobre Nós</h1>
        <p className="mt-4 text-gray-500">Informações da oficina indisponíveis no momento.</p>
      </div>
    )
  }

  const nome = getMetafieldValue(info.metadata?.nome_oficina) || info.title
  const sobre = getMetafieldValue(info.metadata?.sobre)
  const telefone = getMetafieldValue(info.metadata?.telefone)
  const email = getMetafieldValue(info.metadata?.email)
  const endereco = getMetafieldValue(info.metadata?.endereco)
  const horario = getMetafieldValue(info.metadata?.horario)
  const fachada = info.metadata?.imagem_fachada

  return (
    <div>
      {fachada?.imgix_url && (
        <div className="relative h-64 w-full overflow-hidden md:h-96">
          <img
            src={`${fachada.imgix_url}?w=2000&h=800&fit=crop&auto=format,compress`}
            alt={nome}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent">
            <h1 className="mx-auto w-full max-w-6xl px-4 pb-8 text-4xl font-extrabold text-white">{nome}</h1>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-4xl px-4 py-16">
        {!fachada?.imgix_url && (
          <h1 className="mb-8 text-4xl font-extrabold text-dark">{nome}</h1>
        )}

        {sobre && (
          <div className="mb-12">
            <h2 className="mb-4 text-2xl font-bold text-dark">Sobre a oficina</h2>
            <p className="text-lg leading-relaxed text-gray-700">{sobre}</p>
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2">
          {telefone && (
            <ContactItem icon="phone" label="Telefone">
              <a href={`tel:${telefone.replace(/\s/g, '')}`} className="hover:text-brand-600">{telefone}</a>
            </ContactItem>
          )}
          {email && (
            <ContactItem icon="mail" label="Email">
              <a href={`mailto:${email}`} className="hover:text-brand-600">{email}</a>
            </ContactItem>
          )}
          {endereco && (
            <ContactItem icon="location" label="Endereço">
              {endereco}
            </ContactItem>
          )}
          {horario && (
            <ContactItem icon="clock" label="Horário de funcionamento">
              {horario}
            </ContactItem>
          )}
        </div>
      </div>
    </div>
  )
}

function ContactItem({
  icon,
  label,
  children,
}: {
  icon: 'phone' | 'mail' | 'location' | 'clock'
  label: string
  children: React.ReactNode
}) {
  const paths: Record<string, string> = {
    phone: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
    mail: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    location: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z',
    clock: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  }

  return (
    <div className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-6">
      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={paths[icon]} />
        </svg>
      </div>
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">{label}</h3>
        <p className="mt-1 text-gray-800">{children}</p>
      </div>
    </div>
  )
}