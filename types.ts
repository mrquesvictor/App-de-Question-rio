
export enum ProfileType {
  None = 'none',
  Bakery = 'padaria',
  Clinic = 'clinica',
  Emerson = 'emerson',
  Paulo = 'paulo',
}

export interface FormData {
  // Section 1
  razaoSocial: string;
  instagramHandle: string;
  cidadeRaio: string;
  siteWhatsapp: string;
  nomePreenche: string;
  cargoPreenche: string;
  emailPreenche: string;
  decisorFinal: 'sim' | 'nao' | '';
  quemDecide: string;

  // Section 2
  objetivos: string[];
  outroObjetivo: string;

  // Section 3
  persona: string;
  ticketMedio: string;
  objecoes: string;
  picosHorario: string;

  // Section 4
  topProdutos: { nome: string; ticket: string; margem: string }[];
  diferenciais: string[];
  outroDiferencial: string;

  // Section 5
  frequenciaPosts: string;
  frequenciaStories: string;
  frequenciaReels: string;
  frequenciaLives: string;
  melhorFormato: string;
  ferramentasUsadas: string;
  canaisIntegrados: string[];
  outroCanal: string;

  // Section 6
  seguidoresAtuais: string;
  crescimentoPercentual: string;
  alcanceMedio: string;
  viewsMediosReels: string;
  engajamentoMedio: string;
  cliquesBioSemana: string;
  postsHerois: string;

  // Section 7
  ugcDisponivel: 'sim' | 'nao' | '';
  depoimentos: string;
  antesDepois: 'sim' | 'nao' | 'na' | '';
  bancoMidia: 'sim' | 'nao' | '';
  nivelBancoMidia: 'basico' | 'bom' | 'excelente' | '';

  // Section 8
  concorrente1: string;
  concorrente2: string;
  concorrente3: string;
  referencia1: string;
  referencia2: string;
  referencia3: string;
  oQueAdmira: string;
  oQueEvitar: string;

  // Section 9
  tomDeVoz: string[];
  palavrasSempreUsa: string;
  palavrasNuncaUsa: string;

  // Section 10
  distribuicaoEducacao: string;
  distribuicaoBastidores: string;
  distribuicaoProvaSocial: string;
  distribuicaoOfertas: string;
  distribuicaoAutoridade: string;
  
  // Section 11
  verbaMensal: string;
  historicoImpulsionamento: string;
  restricoesDatas: string;

  // Section 12
  equipeDisponivel: string;
  slaAprovacoes: string;
  gravacoesPresenciais: 'sim' | 'nao' | '';
  locaisAutorizados: string;

  // Section 13
  itensProibidos: string;
  avisosObrigatorios: string;

  // BLOCOS ESPECÍFICOS
  // Padaria
  canaisVendaPadaria: string[];
  picosPadaria: string;
  itensSazonaisPadaria: string;
  capacidadeProducaoPadaria: string;

  // Clinica
  procedimentosFocoClinica: string;
  agendaNoShowClinica: string;
  politicaConsultaClinica: string;
  consentimentoAntesDepoisClinica: 'sim' | 'nao' | '';
  limitesRegulatoriosClinica: string;

  // Emerson
  objetivoPrincipalEmerson: string;
  pilaresConteudoEmerson: string;
  temasProibidosEmerson: string;
  ativosEmerson: string;
  ctaPrimarioEmerson: string;
  tempoDisponivelEmerson: string;

  // Paulo
  objetivoPublicoPaulo: string;
  propostaValorPaulo: string;
  portfolioPaulo: string;
  funilAtualPaulo: string;

  // Section 14
  acuracidadeInfo: boolean;
  dataInicio: string;
  janelaTestesAB: string;
  
  // Section 15 & Termos
  termosUso: boolean;
}
