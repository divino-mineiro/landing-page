/**
 * Quem vende o ERP Divino. Aparece no rodapé, nos termos, na privacidade e na janela "Políticas jurídicas"
 * do pagamento (Decreto nº 7.962/2013: nome empresarial, CNPJ, endereço e contato em local de destaque).
 * Mudou algum dado (endereço depois da alteração contratual, por exemplo)? Troque só aqui e em docs-fonte/.
 */
export const empresa = {
  razaoSocial: 'ZINID TECNOLOGIA DA INFORMACAO UNIPESSOAL LTDA',
  /** Como aparece no rodapé (sem o "UNIPESSOAL"). Nos termos, na privacidade e no Jurídico vale a razão social completa. */
  nomeRodape: 'ZINID TECNOLOGIA DA INFORMACAO LTDA',
  cnpj: '57.784.934/0001-89',
  endereco: 'Alameda Rio Negro, 503, Sala 2020',
  bairro: 'Alphaville Centro Industrial e Empresarial',
  cidade: 'Barueri/SP',
  cep: '06454-000',
  telefone: '(11) 91235-3038',
  whatsapp: 'https://wa.me/5511912353038',
  email: 'contato@divinoerp.com.br',
  financeiro: 'financeiro@divinoerp.com.br',
}

export const enderecoCompleto = `${empresa.endereco}, ${empresa.bairro}, ${empresa.cidade}, CEP ${empresa.cep}`

/** Redes do ERP Divino. Só entra aqui o perfil que já existe; o resto aparece quando for criado. */
export const redes: { nome: 'Instagram' | 'Facebook' | 'LinkedIn' | 'YouTube'; href: string }[] = [
  { nome: 'Instagram', href: 'https://www.instagram.com/divinoerp/' },
  { nome: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61597870381398' },
  { nome: 'LinkedIn', href: 'https://www.linkedin.com/in/divinoerp/' },
  { nome: 'YouTube', href: 'https://www.youtube.com/@divinoerp' },
]
