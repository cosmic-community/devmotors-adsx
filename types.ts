// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Cosmic image/file metafield
export interface CosmicImage {
  url: string;
  imgix_url: string;
}

// Serviços
export interface Servico extends CosmicObject {
  type: 'servicos';
  metadata: {
    nome?: string;
    descricao?: string;
    preco?: string;
    tempo_estimado?: string;
    imagem?: CosmicImage;
  };
}

// Depoimentos
export interface Depoimento extends CosmicObject {
  type: 'depoimentos';
  metadata: {
    nome_cliente?: string;
    avaliacao?: string | number;
    comentario?: string;
    foto?: CosmicImage;
  };
}

// Informações da Oficina
export interface Informacao extends CosmicObject {
  type: 'informacoes';
  metadata: {
    nome_oficina?: string;
    sobre?: string;
    telefone?: string;
    email?: string;
    endereco?: string;
    horario?: string;
    imagem_fachada?: CosmicImage;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isServico(obj: CosmicObject): obj is Servico {
  return obj.type === 'servicos';
}

export function isDepoimento(obj: CosmicObject): obj is Depoimento {
  return obj.type === 'depoimentos';
}

export function isInformacao(obj: CosmicObject): obj is Informacao {
  return obj.type === 'informacoes';
}