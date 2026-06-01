# DevMotors

![App Preview](https://imgix.cosmicjs.com/2aeac540-5e11-11f1-b0c4-116f33f477c7-autopilot-photo-1625047509168-a7026f36de04-1780356325257.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

DevMotors é um site moderno e responsivo para uma oficina mecânica de carros, construído com Next.js 16 e gerenciado pelo [Cosmic](https://www.cosmicjs.com). O site exibe os serviços oferecidos, depoimentos de clientes satisfeitos e informações de contato da oficina.

## Features

- 🏠 **Homepage atraente** com hero, serviços em destaque, depoimentos e informações de contato
- 🔧 **Página de Serviços** com preço, tempo estimado e imagens de cada serviço
- 💬 **Página de Depoimentos** com avaliações em estrelas e fotos dos clientes
- 📄 **Página Sobre / Contato** com endereço, horário, telefone e email
- 📱 **Design totalmente responsivo** otimizado para mobile e desktop
- ⚡ **Renderização no servidor** com Next.js App Router para alta performance
- 🎨 **Interface moderna** construída com Tailwind CSS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a1e14a64f8c03c5a96d2e43&clone_repository=6a1e15914f8c03c5a96d2e6b)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: site para oficina de carro"

### Code Generation Prompt

> Build a Next.js application for a website called "devmotors". The content is managed in Cosmic CMS with the following object types: servicos, depoimentos, informacoes. Create a beautiful, modern, responsive design with a homepage and pages for each content type. User instructions: site para oficina de carro

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com) headless CMS

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with a bucket containing the `servicos`, `depoimentos`, and `informacoes` object types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set up environment variables (these are provided automatically when deploying with Cosmic):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all services
const { objects: servicos } = await cosmic.objects
  .find({ type: 'servicos' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single testimonial
const { object: depoimento } = await cosmic.objects
  .findOne({ type: 'depoimentos', slug: 'cliente-satisfeito' })
  .depth(1)
```

## Cosmic CMS Integration

This app reads three object types from your Cosmic bucket:

- **servicos** — name, description, price, estimated time, and image
- **depoimentos** — client name, rating, comment, and photo
- **informacoes** — workshop name, about, phone, email, address, hours, and facade image

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

- **Vercel**: Connect your repository and add the environment variables in the dashboard
- **Netlify**: Connect your repository and configure the build command `bun run build`

For production, set the `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` environment variables in your hosting platform.
<!-- README_END -->