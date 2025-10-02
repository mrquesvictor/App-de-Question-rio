
import React, { useState, useCallback } from 'react';
import { ProfileType, FormData } from './types';
import { PROFILE_OPTIONS } from './constants';
import { ProfileSelector } from './components/ProfileSelector';
import { SectionWrapper } from './components/SectionWrapper';
import { Input } from './components/form/Input';
import { Textarea } from './components/form/Textarea';
import { Checkbox } from './components/form/Checkbox';
import { RadioGroup } from './components/form/RadioGroup';

declare global {
  interface Window {
    jspdf: any;
  }
}

const initialFormData: FormData = {
  razaoSocial: '', instagramHandle: '', cidadeRaio: '', siteWhatsapp: '', nomePreenche: '', cargoPreenche: '', emailPreenche: '', decisorFinal: '', quemDecide: '',
  objetivos: [], outroObjetivo: '',
  persona: '', ticketMedio: '', objecoes: '', picosHorario: '',
  topProdutos: Array(5).fill({ nome: '', ticket: '', margem: '' }), diferenciais: [], outroDiferencial: '',
  frequenciaPosts: '', frequenciaStories: '', frequenciaReels: '', frequenciaLives: '', melhorFormato: '', ferramentasUsadas: '', canaisIntegrados: [], outroCanal: '',
  seguidoresAtuais: '', crescimentoPercentual: '', alcanceMedio: '', viewsMediosReels: '', engajamentoMedio: '', cliquesBioSemana: '', postsHerois: '',
  ugcDisponivel: '', depoimentos: '', antesDepois: '', bancoMidia: '', nivelBancoMidia: '',
  concorrente1: '', concorrente2: '', concorrente3: '', referencia1: '', referencia2: '', referencia3: '', oQueAdmira: '', oQueEvitar: '',
  tomDeVoz: [], palavrasSempreUsa: '', palavrasNuncaUsa: '',
  distribuicaoEducacao: '', distribuicaoBastidores: '', distribuicaoProvaSocial: '', distribuicaoOfertas: '', distribuicaoAutoridade: '',
  verbaMensal: '', historicoImpulsionamento: '', restricoesDatas: '',
  equipeDisponivel: '', slaAprovacoes: '', gravacoesPresenciais: '', locaisAutorizados: '',
  itensProibidos: '', avisosObrigatorios: '',
  canaisVendaPadaria: [], picosPadaria: '', itensSazonaisPadaria: '', capacidadeProducaoPadaria: '',
  procedimentosFocoClinica: '', agendaNoShowClinica: '', politicaConsultaClinica: '', consentimentoAntesDepoisClinica: '', limitesRegulatoriosClinica: '',
  objetivoPrincipalEmerson: '', pilaresConteudoEmerson: '', temasProibidosEmerson: '', ativosEmerson: '', ctaPrimarioEmerson: '', tempoDisponivelEmerson: '',
  objetivoPublicoPaulo: '', propostaValorPaulo: '', portfolioPaulo: '', funilAtualPaulo: '',
  acuracidadeInfo: false, dataInicio: '', janelaTestesAB: '',
  termosUso: false,
};

const App: React.FC = () => {
  const [selectedProfile, setSelectedProfile] = useState<ProfileType>(ProfileType.None);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [pdfGenerated, setPdfGenerated] = useState(false);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
        const { checked } = e.target as HTMLInputElement;
        const [key, val] = name.split('.');

        setFormData(prev => {
            const list = (prev[key as keyof FormData] as string[]) || [];
            const newList = checked ? [...list, val] : list.filter(item => item !== val);
            return { ...prev, [key]: newList };
        });
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  }, []);

  const handleTopProdutosChange = (index: number, field: 'nome' | 'ticket' | 'margem', value: string) => {
    setFormData(prev => {
        const newTopProdutos = [...prev.topProdutos];
        newTopProdutos[index] = { ...newTopProdutos[index], [field]: value };
        return { ...prev, topProdutos: newTopProdutos };
    });
  };

  const handleSingleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked }));
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    console.log("Form Data Submitted:", formData);
    // Simulate API call
    setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setPdfGenerated(false); // Reset PDF state for new submission
    }, 2000);
  };
  
  const generatePDF = useCallback(() => {
    if (!window.jspdf) {
        alert("Erro ao carregar a biblioteca de PDF. Tente novamente.");
        return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });

    const profileLabel = PROFILE_OPTIONS.find(p => p.value === selectedProfile)?.label || '';
    
    let y = 20;
    const pageHeight = doc.internal.pageSize.height;
    const margin = 15;
    const lineHeight = 7;
    const fieldIndent = margin + 50;
    const maxWidth = doc.internal.pageSize.width - fieldIndent - margin;


    const checkPageBreak = () => {
        if (y > pageHeight - margin) {
            doc.addPage();
            y = margin;
        }
    };

    const addTitle = (text: string) => {
        doc.setFontSize(18);
        doc.setFont('helvetica', 'bold');
        doc.text(text, margin, y);
        y += lineHeight * 2;
        checkPageBreak();
    };

    const addSectionTitle = (text: string) => {
        y += lineHeight;
        if (y > pageHeight - margin - 20) { // check if there's enough space for title and one field
          doc.addPage();
          y = margin;
        }
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text(text, margin, y);
        y += lineHeight - 2;
        doc.setLineWidth(0.2);
        doc.line(margin, y, doc.internal.pageSize.width - margin, y);
        y += lineHeight;
        checkPageBreak();
    };

    const addField = (label: string, value: any) => {
        if (value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0)) {
            return;
        }

        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        
        let formattedValue: string;
        if (Array.isArray(value)) {
            formattedValue = value.join(', ');
        } else if (typeof value === 'boolean') {
            formattedValue = value ? 'Sim' : 'Não';
        } else {
            formattedValue = String(value);
        }

        const labelLines = doc.splitTextToSize(label, fieldIndent - margin - 5);
        const valueLines = doc.splitTextToSize(formattedValue, maxWidth);
        
        const lineCount = Math.max(labelLines.length, valueLines.length);
        const yBefore = y;

        checkPageBreak();
        if(y < yBefore) { // page break happened
           doc.setFontSize(10);
           doc.setFont('helvetica', 'bold');
        }

        doc.text(labelLines, margin, y);
        doc.setFont('helvetica', 'normal');
        doc.text(valueLines, fieldIndent, y);

        y += lineCount * (lineHeight - 2.5);
        y += 3; 
        checkPageBreak();
    };

    const addTopProducts = () => {
        const products = formData.topProdutos.filter(p => p.nome);
        if (products.length === 0) return;

        y += 5;
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text('Top 5 produtos/serviços:', margin, y);
        y += lineHeight;
        
        doc.setFontSize(10);
        products.forEach((p, i) => {
           const productText = `${i + 1}. ${p.nome} - R$ ${p.ticket} - Margem ${p.margem}%`;
           doc.setFont('helvetica', 'normal');
           doc.text(productText, margin + 5, y);
           y+= (lineHeight - 2);
           checkPageBreak();
        });
        y+= 5;
    };

    // START PDF CONTENT
    addTitle('Resumo da Análise Estratégica');
    addField('Tipo de Perfil:', profileLabel);
    y += lineHeight;

    addSectionTitle('1) Identificação da Marca');
    addField('Razão social:', formData.razaoSocial);
    addField('@Instagram:', formData.instagramHandle);
    addField('Cidade/Raio:', formData.cidadeRaio);
    addField('Site/WhatsApp:', formData.siteWhatsapp);
    addField('Preenchido por:', `${formData.nomePreenche} (${formData.cargoPreenche})`);
    addField('Email:', formData.emailPreenche);
    addField('É decisor final?', formData.decisorFinal ? formData.decisorFinal.charAt(0).toUpperCase() + formData.decisorFinal.slice(1) : '');
    if (formData.decisorFinal === 'nao') addField('Quem decide:', formData.quemDecide);
    
    addSectionTitle('2) Objetivos no Instagram');
    addField('Prioridades:', formData.objetivos);
    if (formData.outroObjetivo) addField('Outro:', formData.outroObjetivo);

    addSectionTitle('3) Público-alvo');
    addField('Persona(s):', formData.persona);
    addField('Ticket médio:', formData.ticketMedio);
    addField('Objeções:', formData.objecoes);
    addField('Picos de horário:', formData.picosHorario);

    addSectionTitle('4) Oferta e Diferenciais');
    addTopProducts();
    addField('Diferenciais:', formData.diferenciais);
    if (formData.outroDiferencial) addField('Outro:', formData.outroDiferencial);
    
    addSectionTitle('5) Presença Digital Atual');
    addField('Frequência:', `Posts: ${formData.frequenciaPosts}/sem, Stories: ${formData.frequenciaStories}/dia, Reels: ${formData.frequenciaReels}/sem, Lives: ${formData.frequenciaLives}/mês`);
    addField('Melhor formato:', formData.melhorFormato);
    addField('Ferramentas:', formData.ferramentasUsadas);
    addField('Canais integrados:', formData.canaisIntegrados);
    if(formData.outroCanal) addField('Outro canal:', formData.outroCanal);

    addSectionTitle('6) Métricas (últimos 90 dias)');
    addField('Seguidores:', formData.seguidoresAtuais);
    addField('Crescimento %:', formData.crescimentoPercentual);
    addField('Alcance médio/post:', formData.alcanceMedio);
    addField('Views médios Reels:', formData.viewsMediosReels);
    addField('Engajamento (ER%) médio:', formData.engajamentoMedio);
    addField('Cliques na bio/semana:', formData.cliquesBioSemana);
    addField('Posts "heróis":', formData.postsHerois);
    
    addSectionTitle('7) Provas Sociais e Ativos');
    addField('UGC disponível?', formData.ugcDisponivel);
    addField('Depoimentos:', formData.depoimentos);
    if (selectedProfile === ProfileType.Clinic) addField('Antes/Depois com consentimento?', formData.antesDepois);
    addField('Banco de mídia próprio?', formData.bancoMidia);
    if(formData.bancoMidia === 'sim') addField('Nível do material:', formData.nivelBancoMidia);

    addSectionTitle('8) Concorrência e Referências');
    addField('Concorrentes:', [formData.concorrente1, formData.concorrente2, formData.concorrente3].filter(Boolean).join(', '));
    addField('Referências:', [formData.referencia1, formData.referencia2, formData.referencia3].filter(Boolean).join(', '));
    addField('O que admira:', formData.oQueAdmira);
    addField('O que evitar:', formData.oQueEvitar);
    
    addSectionTitle('9) Diretrizes de Marca');
    addField('Tom de voz:', formData.tomDeVoz);
    addField('Sempre usa:', formData.palavrasSempreUsa);
    addField('Nunca usa:', formData.palavrasNuncaUsa);
    
    addSectionTitle('10) Linha Editorial (%)');
    addField('Distribuição:', `Educação: ${formData.distribuicaoEducacao}%, Bastidores: ${formData.distribuicaoBastidores}%, Prova social: ${formData.distribuicaoProvaSocial}%, Ofertas: ${formData.distribuicaoOfertas}%, Autoridade: ${formData.distribuicaoAutoridade}%`);

    addSectionTitle('11) Mídia Paga');
    addField('Verba mensal (R$):', formData.verbaMensal);
    addField('Histórico:', formData.historicoImpulsionamento);
    addField('Restrições de datas:', formData.restricoesDatas);
    
    addSectionTitle('12) Operação/Recursos');
    addField('Equipe disponível:', formData.equipeDisponivel);
    addField('SLA para aprovações (h):', formData.slaAprovacoes);
    addField('Gravações presenciais?', formData.gravacoesPresenciais);
    addField('Locais autorizados:', formData.locaisAutorizados);

    addSectionTitle('13) Riscos/Compliance');
    addField('Itens proibidos:', formData.itensProibidos);
    addField('Avisos obrigatórios:', formData.avisosObrigatorios);
    
    if (selectedProfile === ProfileType.Bakery) {
        addSectionTitle('Bloco Específico — Padaria');
        addField('Canais de venda:', formData.canaisVendaPadaria);
        addField('Picos:', formData.picosPadaria);
        addField('Itens sazonais:', formData.itensSazonaisPadaria);
        addField('Capacidade de produção:', formData.capacidadeProducaoPadaria);
    } else if (selectedProfile === ProfileType.Clinic) {
        addSectionTitle('Bloco Específico — Clínica de Estética');
        addField('Procedimentos foco:', formData.procedimentosFocoClinica);
        addField('Agenda (% no-show):', formData.agendaNoShowClinica);
        addField('Política de consulta:', formData.politicaConsultaClinica);
        addField('Consentimento A/D:', formData.consentimentoAntesDepoisClinica);
        addField('Limites regulatórios:', formData.limitesRegulatoriosClinica);
    } else if (selectedProfile === ProfileType.Emerson) {
        addSectionTitle('Bloco Específico — Emerson Garcia');
        addField('Objetivo principal:', formData.objetivoPrincipalEmerson);
        addField('Pilares de conteúdo:', formData.pilaresConteudoEmerson);
        addField('Temas proibidos:', formData.temasProibidosEmerson);
        addField('Ativos:', formData.ativosEmerson);
        addField('CTA primário:', formData.ctaPrimarioEmerson);
        addField('Tempo disponível (h/sem):', formData.tempoDisponivelEmerson);
    } else if (selectedProfile === ProfileType.Paulo) {
        addSectionTitle('Bloco Específico — Paulo Oliveira');
        addField('Objetivo e público:', formData.objetivoPublicoPaulo);
        addField('Proposta de valor:', formData.propostaValorPaulo);
        addField('Portfólio/KPIs:', formData.portfolioPaulo);
        addField('Funil atual:', formData.funilAtualPaulo);
    }

    addSectionTitle('14) Aprovação & Prazos');
    addField('Data de início:', formData.dataInicio);
    addField('Janela para testes A/B (semanas):', formData.janelaTestesAB);
    addField('Acuracidade confirmada:', formData.acuracidadeInfo);

    addSectionTitle('15) Termos de Uso');
    addField('Termos de uso aceitos:', formData.termosUso);

    doc.save(`analise-perfil-${profileLabel.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase()}.pdf`);
    setPdfGenerated(true);
}, [formData, selectedProfile]);


  if (submitSuccess) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
        <h2 className="text-3xl font-bold text-green-400 mb-4">Obrigado!</h2>
        <p className="text-lg text-gray-300 mb-8">Suas respostas foram enviadas com sucesso.</p>
        <div className="flex flex-col sm:flex-row gap-4">
            {!pdfGenerated ? (
              <button
                onClick={generatePDF}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
              >
                Gerar PDF
              </button>
            ) : (
              <button
                onClick={() => {
                  setSubmitSuccess(false);
                  setSelectedProfile(ProfileType.None);
                  setFormData(initialFormData);
                  setPdfGenerated(false);
                }}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
              >
                Preencher Novo Formulário
              </button>
            )}
        </div>
      </div>
    );
  }

  if (selectedProfile === ProfileType.None) {
    return <ProfileSelector onSelect={setSelectedProfile} />;
  }
  
  const selectedProfileLabel = PROFILE_OPTIONS.find(p => p.value === selectedProfile)?.label || '';

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-white mb-2">Formulário de Análise Estratégica</h1>
        <p className="text-xl text-indigo-400 font-semibold">{selectedProfileLabel}</p>
         <button 
          onClick={() => setSelectedProfile(ProfileType.None)}
          className="text-sm text-gray-400 hover:text-indigo-400 mt-4 transition-colors"
        >
          &larr; Voltar para seleção de perfil
        </button>
      </div>
      <form onSubmit={handleSubmit}>
        <SectionWrapper title="1) Identificação da Marca" description="Informações básicas para identificarmos o seu negócio.">
          <Input label="Razão social e nome fantasia" name="razaoSocial" value={formData.razaoSocial} onChange={handleChange} required />
          <Input label="@Instagram oficial" name="instagramHandle" value={formData.instagramHandle} onChange={handleChange} required />
          <Input label="Cidade/raio de atendimento (km)" name="cidadeRaio" value={formData.cidadeRaio} onChange={handleChange} />
          <Input label="Site/WhatsApp principal" name="siteWhatsapp" value={formData.siteWhatsapp} onChange={handleChange} required />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Input label="Quem preenche (nome)" name="nomePreenche" value={formData.nomePreenche} onChange={handleChange} required/>
              <Input label="Cargo" name="cargoPreenche" value={formData.cargoPreenche} onChange={handleChange} required/>
              <Input label="E-mail" type="email" name="emailPreenche" value={formData.emailPreenche} onChange={handleChange} required/>
          </div>
          <RadioGroup legend="Você é o decisor final?" name="decisorFinal" selectedValue={formData.decisorFinal} onChange={handleChange} options={[{value: 'sim', label: 'Sim'}, {value: 'nao', label: 'Não'}]} />
          {formData.decisorFinal === 'nao' && <Input label="Quem decide?" name="quemDecide" value={formData.quemDecide} onChange={handleChange}/>}
        </SectionWrapper>
        
        <SectionWrapper title="2) Objetivos no Instagram" description="Priorize de 1 a 4. O que é mais importante para você no Instagram?">
            {['Vendas diretas', 'Tráfego físico', 'Geração de leads/agenda', 'Autoridade/branding', 'Comunidade/engajamento'].map(obj => (
                <Checkbox key={obj} label={obj} name={`objetivos.${obj}`} checked={formData.objetivos.includes(obj)} onChange={handleChange} />
            ))}
            <Input label="Outro:" name="outroObjetivo" value={formData.outroObjetivo} onChange={handleChange}/>
        </SectionWrapper>

        <SectionWrapper title="3) Público-alvo">
            <Textarea label="Persona(s) principais (idade, gênero, renda, bairro, interesses)" name="persona" value={formData.persona} onChange={handleChange} />
            <Input label="Ticket médio atual" name="ticketMedio" value={formData.ticketMedio} onChange={handleChange}/>
            <Textarea label="Principais objeções do público hoje" name="objecoes" value={formData.objecoes} onChange={handleChange}/>
            <Input label="Datas/horários de pico (semana e dia)" name="picosHorario" value={formData.picosHorario} onChange={handleChange}/>
        </SectionWrapper>

        <SectionWrapper title="4) Oferta e Diferenciais">
            <p className="text-sm font-medium text-gray-300 mb-2">Top 5 produtos/serviços (com ticket e margem aproximada):</p>
            <div className="space-y-4">
            {formData.topProdutos.map((p, i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-3 bg-gray-700/50 rounded-md">
                    <Input label={`Produto/Serviço ${i + 1}`} name={`topProdutos.${i}.nome`} value={p.nome} onChange={(e) => handleTopProdutosChange(i, 'nome', e.target.value)} />
                    <Input label="Ticket (R$)" name={`topProdutos.${i}.ticket`} value={p.ticket} onChange={(e) => handleTopProdutosChange(i, 'ticket', e.target.value)} />
                    <Input label="Margem (%)" name={`topProdutos.${i}.margem`} value={p.margem} onChange={(e) => handleTopProdutosChange(i, 'margem', e.target.value)} />
                </div>
            ))}
            </div>
            <p className="text-sm font-medium text-gray-300 mt-6 mb-2">Diferenciais competitivos (marque):</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {['Qualidade superior', 'Preço', 'Experiência/ambiente', 'Atendimento', 'Logística/velocidade', 'Localização', 'Certificações/segurança'].map(d => (
                    <Checkbox key={d} label={d} name={`diferenciais.${d}`} checked={formData.diferenciais.includes(d)} onChange={handleChange}/>
                ))}
            </div>
            <Input label="Outro:" name="outroDiferencial" value={formData.outroDiferencial} onChange={handleChange}/>
        </SectionWrapper>
        
        {/* ... Sections 5 to 13 ... */}
        <SectionWrapper title="5) Presença Digital Atual">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Input label="Posts/sem" name="frequenciaPosts" type="number" value={formData.frequenciaPosts} onChange={handleChange} />
              <Input label="Stories/dia" name="frequenciaStories" type="number" value={formData.frequenciaStories} onChange={handleChange} />
              <Input label="Reels/sem" name="frequenciaReels" type="number" value={formData.frequenciaReels} onChange={handleChange} />
              <Input label="Lives/mês" name="frequenciaLives" type="number" value={formData.frequenciaLives} onChange={handleChange} />
            </div>
            <Input label="Formatos com melhor desempenho" name="melhorFormato" value={formData.melhorFormato} onChange={handleChange} />
            <Input label="Ferramentas usadas (agendador/edição/CRM)" name="ferramentasUsadas" value={formData.ferramentasUsadas} onChange={handleChange} />
             <p className="text-sm font-medium text-gray-300 mt-6 mb-2">Canais integrados:</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {['WhatsApp', 'Site', 'iFood/Rappi', 'YouTube', 'LinkedIn'].map(c => (
                  <Checkbox key={c} label={c} name={`canaisIntegrados.${c}`} checked={formData.canaisIntegrados.includes(c)} onChange={handleChange}/>
              ))}
            </div>
            <Input label="Outro" name="outroCanal" value={formData.outroCanal} onChange={handleChange}/>
        </SectionWrapper>
        
        <SectionWrapper title="6) Métricas (últimos 90 dias)">
            <p className="text-gray-400 text-sm">Por favor, anexe os prints do Instagram Insights no final do formulário.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Seguidores atuais" name="seguidoresAtuais" value={formData.seguidoresAtuais} onChange={handleChange} />
                <Input label="Crescimento %" name="crescimentoPercentual" value={formData.crescimentoPercentual} onChange={handleChange} />
                <Input label="Alcance médio/post" name="alcanceMedio" value={formData.alcanceMedio} onChange={handleChange} />
                <Input label="Views médios de Reels" name="viewsMediosReels" value={formData.viewsMediosReels} onChange={handleChange} />
                <Input label="Engajamento (ER%) médio" name="engajamentoMedio" value={formData.engajamentoMedio} onChange={handleChange} />
                <Input label="Cliques na bio/WhatsApp por semana" name="cliquesBioSemana" value={formData.cliquesBioSemana} onChange={handleChange} />
            </div>
            <Textarea label="Principais posts 'heróis' (URLs ou datas)" name="postsHerois" value={formData.postsHerois} onChange={handleChange} />
        </SectionWrapper>
        
        <SectionWrapper title="7) Provas Sociais e Ativos">
            <RadioGroup legend="UGC disponível?" name="ugcDisponivel" selectedValue={formData.ugcDisponivel} onChange={handleChange} options={[{value: 'sim', label: 'Sim'}, {value: 'nao', label: 'Não'}]} />
            <Input label="Depoimentos/avaliações (Google/Stars)" name="depoimentos" value={formData.depoimentos} onChange={handleChange} />
            { (selectedProfile === ProfileType.Clinic) &&
                <RadioGroup legend="Antes/depois com consentimento?" name="antesDepois" selectedValue={formData.antesDepois} onChange={handleChange} options={[{value: 'sim', label: 'Sim'}, {value: 'nao', label: 'Não'}]} />
            }
            <RadioGroup legend="Banco de fotos/vídeos próprio?" name="bancoMidia" selectedValue={formData.bancoMidia} onChange={handleChange} options={[{value: 'sim', label: 'Sim'}, {value: 'nao', label: 'Não'}]} />
            {formData.bancoMidia === 'sim' && <RadioGroup legend="Nível do material" name="nivelBancoMidia" selectedValue={formData.nivelBancoMidia} onChange={handleChange} options={[{value: 'basico', label: 'Básico'}, {value: 'bom', label: 'Bom'}, {value: 'excelente', label: 'Excelente'}]} />}
        </SectionWrapper>

        <SectionWrapper title="8) Concorrência e Referências">
            <p className="text-sm font-medium text-gray-300 mb-2">3 concorrentes diretos (@):</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input label="Concorrente 1" name="concorrente1" value={formData.concorrente1} onChange={handleChange} />
                <Input label="Concorrente 2" name="concorrente2" value={formData.concorrente2} onChange={handleChange} />
                <Input label="Concorrente 3" name="concorrente3" value={formData.concorrente3} onChange={handleChange} />
            </div>
             <p className="text-sm font-medium text-gray-300 mt-6 mb-2">3 perfis referência/inspiração (@):</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input label="Referência 1" name="referencia1" value={formData.referencia1} onChange={handleChange} />
                <Input label="Referência 2" name="referencia2" value={formData.referencia2} onChange={handleChange} />
                <Input label="Referência 3" name="referencia3" value={formData.referencia3} onChange={handleChange} />
            </div>
            <Textarea label="O que admira neles?" name="oQueAdmira" value={formData.oQueAdmira} onChange={handleChange} />
            <Textarea label="O que evitar?" name="oQueEvitar" value={formData.oQueEvitar} onChange={handleChange} />
        </SectionWrapper>
        
        <SectionWrapper title="9) Diretrizes de Marca">
            <p className="text-sm font-medium text-gray-300 mb-2">Tom de voz (marque 2):</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Técnico', 'Educativo', 'Direto', 'Motivacional', 'Premium', 'Popular', 'Bem-humorado', 'Sério'].map(t => (
                    <Checkbox key={t} label={t} name={`tomDeVoz.${t}`} checked={formData.tomDeVoz.includes(t)} onChange={handleChange}/>
                ))}
            </div>
            <Textarea label="Palavras que a marca sempre usa" name="palavrasSempreUsa" value={formData.palavrasSempreUsa} onChange={handleChange} />
            <Textarea label="Palavras que a marca nunca usa" name="palavrasNuncaUsa" value={formData.palavrasNuncaUsa} onChange={handleChange} />
            <p className="text-gray-400 text-sm">Paleta/fonte/logotipo (anexar arquivos no final, se houver).</p>
        </SectionWrapper>
        
        <SectionWrapper title="10) Linha Editorial" description="Distribua 100% entre as categorias.">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                <Input label="Educação/Útil (%)" name="distribuicaoEducacao" type="number" value={formData.distribuicaoEducacao} onChange={handleChange} />
                <Input label="Bastidores/Rotina (%)" name="distribuicaoBastidores" type="number" value={formData.distribuicaoBastidores} onChange={handleChange} />
                <Input label="Prova social/Cases (%)" name="distribuicaoProvaSocial" type="number" value={formData.distribuicaoProvaSocial} onChange={handleChange} />
                <Input label="Ofertas/Promoções (%)" name="distribuicaoOfertas" type="number" value={formData.distribuicaoOfertas} onChange={handleChange} />
                <Input label="Autoridade/Opinião (%)" name="distribuicaoAutoridade" type="number" value={formData.distribuicaoAutoridade} onChange={handleChange} />
            </div>
        </SectionWrapper>

        <SectionWrapper title="11) Mídia Paga">
            <Input label="Verba mensal disponível (R$)" name="verbaMensal" value={formData.verbaMensal} onChange={handleChange} />
            <Textarea label="Histórico de impulsionamento (CBO/ABO, públicos, CPL/CAC)" name="historicoImpulsionamento" value={formData.historicoImpulsionamento} onChange={handleChange} />
            <Input label="Restrições de datas (folga/alta demanda)" name="restricoesDatas" value={formData.restricoesDatas} onChange={handleChange} />
        </SectionWrapper>
        
        <SectionWrapper title="12) Operação/Recursos">
            <Textarea label="Equipe disponível para conteúdo (função e horas/sem)" name="equipeDisponivel" value={formData.equipeDisponivel} onChange={handleChange} />
            <Input label="SLA para aprovações (h)" name="slaAprovacoes" value={formData.slaAprovacoes} onChange={handleChange} />
            <RadioGroup legend="Possibilidade de gravações presenciais?" name="gravacoesPresenciais" selectedValue={formData.gravacoesPresenciais} onChange={handleChange} options={[{value: 'sim', label: 'Sim'}, {value: 'nao', label: 'Não'}]} />
            <Textarea label="Locais/ambientes autorizados para filmar" name="locaisAutorizados" value={formData.locaisAutorizados} onChange={handleChange} />
        </SectionWrapper>
        
        <SectionWrapper title="13) Riscos/Compliance">
            <Textarea label="Itens que NÃO podem aparecer (marcas de terceiros, procedimentos, bebidas, etc.)" name="itensProibidos" value={formData.itensProibidos} onChange={handleChange} />
            <Textarea label="Avisos obrigatórios (ANVISA/CFM/COFFITO, “beba com moderação”, etc.)" name="avisosObrigatorios" value={formData.avisosObrigatorios} onChange={handleChange} />
        </SectionWrapper>
        
        {/* BLOCOS ESPECÍFICOS */}
        {selectedProfile === ProfileType.Bakery && (
          <SectionWrapper title="Bloco Específico — Padaria">
            <p className="text-sm font-medium text-gray-300 mb-2">Canais de venda:</p>
            <div className="grid grid-cols-2 gap-4">
              {['Balcão', 'Delivery próprio', 'iFood/Rappi', 'WhatsApp'].map(c => (
                <Checkbox key={c} label={c} name={`canaisVendaPadaria.${c}`} checked={formData.canaisVendaPadaria.includes(c)} onChange={handleChange}/>
              ))}
            </div>
            <Input label="Picos diários (manhã/tarde/noite) e semanais" name="picosPadaria" value={formData.picosPadaria} onChange={handleChange} />
            <Textarea label="Itens sazonais (Páscoa, Festa Junina, Natal) e previsões" name="itensSazonaisPadaria" value={formData.itensSazonaisPadaria} onChange={handleChange} />
            <Input label="Capacidade de produção/dia e ruptura comum" name="capacidadeProducaoPadaria" value={formData.capacidadeProducaoPadaria} onChange={handleChange} />
          </SectionWrapper>
        )}
        
        {selectedProfile === ProfileType.Clinic && (
          <SectionWrapper title="Bloco Específico — Clínica de Estética">
              <Textarea label="Procedimentos foco (top 5) + ticket/LTV" name="procedimentosFocoClinica" value={formData.procedimentosFocoClinica} onChange={handleChange} />
              <Input label="Agenda: % de no-show" name="agendaNoShowClinica" value={formData.agendaNoShowClinica} onChange={handleChange} />
              <Input label="Política de consulta" name="politicaConsultaClinica" value={formData.politicaConsultaClinica} onChange={handleChange} />
              <RadioGroup legend="Consentimento para antes/depois" name="consentimentoAntesDepoisClinica" selectedValue={formData.consentimentoAntesDepoisClinica} onChange={handleChange} options={[{value: 'sim', label: 'Sim'}, {value: 'nao', label: 'Não'}]} />
              <Textarea label="Limites regulatórios internos (o que não prometer/mostrar)" name="limitesRegulatoriosClinica" value={formData.limitesRegulatoriosClinica} onChange={handleChange} />
          </SectionWrapper>
        )}

        {selectedProfile === ProfileType.Emerson && (
          <SectionWrapper title="Bloco Específico — Perfil Profissional — Emerson Garcia">
              <Input label="Objetivo principal (autoridade/leads/palestras/PR)" name="objetivoPrincipalEmerson" value={formData.objetivoPrincipalEmerson} onChange={handleChange} />
              <Textarea label="Áreas de atuação e 'pilares' de conteúdo" name="pilaresConteudoEmerson" value={formData.pilaresConteudoEmerson} onChange={handleChange} />
              <Textarea label="Temas proibidos/limites de exposição" name="temasProibidosEmerson" value={formData.temasProibidosEmerson} onChange={handleChange} />
              <Textarea label="Ativos: cases, números, prêmios, mídia espontânea" name="ativosEmerson" value={formData.ativosEmerson} onChange={handleChange} />
              <Input label="CTA primário (DM, WhatsApp, site)" name="ctaPrimarioEmerson" value={formData.ctaPrimarioEmerson} onChange={handleChange} />
              <Input label="Tempo semanal disponível p/ gravação (h)" name="tempoDisponivelEmerson" value={formData.tempoDisponivelEmerson} onChange={handleChange} />
          </SectionWrapper>
        )}

        {selectedProfile === ProfileType.Paulo && (
          <SectionWrapper title="Bloco Específico — Perfil Profissional — Paulo Oliveira">
              <Textarea label="Objetivo e público (se difere do Emerson)" name="objetivoPublicoPaulo" value={formData.objetivoPublicoPaulo} onChange={handleChange} />
              <Textarea label="Proposta única de valor/ângulo editorial" name="propostaValorPaulo" value={formData.propostaValorPaulo} onChange={handleChange} />
              <Textarea label="Portfólio e métricas de resultados (KPI's)" name="portfolioPaulo" value={formData.portfolioPaulo} onChange={handleChange} />
              <Textarea label="Funil atual (Topo–Meio–Fundo) + lead magnet" name="funilAtualPaulo" value={formData.funilAtualPaulo} onChange={handleChange} />
          </SectionWrapper>
        )}
        
        <SectionWrapper title="14) Aprovação & Prazos">
          <Input label="Data desejada para início do plano" name="dataInicio" type="date" value={formData.dataInicio} onChange={handleChange} />
          <Input label="Janela para testes A/B (semanas)" name="janelaTestesAB" value={formData.janelaTestesAB} onChange={handleChange} />
          <div className="mt-4">
              <Checkbox label="Confirmo a acuracidade das informações" name="acuracidadeInfo" checked={formData.acuracidadeInfo} onChange={handleSingleCheckboxChange} />
          </div>
        </SectionWrapper>
        
        <SectionWrapper title="15) Anexos">
            <p className="text-gray-400">Por favor, envie os seguintes arquivos para o nosso e-mail ou WhatsApp:</p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 mt-4">
                <li>Prints do Insights (últimos 90 dias)</li>
                <li>Exemplos de artes/vídeos aprovados</li>
                <li>Lista de hashtags atuais</li>
                <li>Links de posts com melhor/pior desempenho</li>
                <li>Manual de marca (logotipo, paleta, fontes) se houver</li>
            </ul>
        </SectionWrapper>
        
        <SectionWrapper title="Termos de Uso de Conteúdo">
            <Checkbox 
                label="Autorizo o uso do material enviado (imagens, depoimentos, antes/depois, logos) para análise e propostas estratégicas e declaro ciência sobre diretrizes legais do meu segmento." 
                name="termosUso" 
                checked={formData.termosUso} 
                onChange={handleSingleCheckboxChange} 
                required
            />
        </SectionWrapper>

        <div className="mt-8 text-center">
          <button 
            type="submit"
            disabled={isSubmitting || !formData.termosUso}
            className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-bold py-3 px-12 rounded-lg transition-all duration-300 ease-in-out text-lg shadow-lg"
          >
            {isSubmitting ? 'Enviando...' : 'Enviar Análise'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default App;
