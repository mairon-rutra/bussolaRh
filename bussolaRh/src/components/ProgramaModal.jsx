import React from 'react';

export default function ProgramaModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        padding: '20px',
        boxSizing: 'border-box'
      }}
    >
      {/* Janela principal do Modal (impede que clicar dentro feche o modal) */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '650px',
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
          overflow: 'hidden'
        }}
      >
        {/* Cabeçalho fixo do Modal */}
        <div style={{
          padding: '24px 30px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          <h3 style={{ margin: 0, color: 'var(--texto-principal)', fontSize: '1.6rem' }}>
            Conheça Nosso Programa
          </h3>
        </div>

        {/* Bloco interno do texto com barra de rolagem (Scroll) */}
        <div style={{
          padding: '25px 30px',
          overflowY: 'auto',
          color: 'var(--texto-suave)',
          lineHeight: 1.7,
          fontSize: '1.05rem',
          flex: 1
        }}>
          {/* =========================================================
              ESCREVA OU COLE O SEU TEXTO LONGO AQUI DENTRO
              Você pode usar várias tags <p>, <h3>, <ul>, etc.
             ========================================================= */}

          <h2 style={{ color: 'var(--azul-claro)', marginTop: 0 }}>
            Problema encontrado
          </h2>
          <p>
            O turnover (rotatividade de colaboradores) é um dos desafios mais silenciosos e custosos do mercado corporativo moderno. Quando uma empresa perde um funcionário, ela não perde apenas um braço operacional — perdem-se investimento em capacitação, conhecimento de processos e, frequentemente, o clima organizacional da equipe. 
          </p>
          <p>
            Embora grandes corporações contem com departamentos inteiros de RH e ferramentas robustas de inteligência de dados para reter seus talentos, as empresas de pequeno e médio porte (PMEs) costumam ser as mais impactadas pela rotatividade e as menos preparadas para diagnosticá-la e combatê-la a tempo. 
          </p>
          
          <h2 style={{ color: 'var(--azul-claro)', marginTop: 0 }}>
            Dados e Evidências
          </h2>
          <p>
            O mercado de trabalho brasileiro enfrenta uma crise acelerada de retenção de talentos. 
            O tempo médio de permanência do trabalhador no mesmo emprego despencou 27% entre 2021 e 2026 (caindo de 25,2 para 18,4 meses). Esse fenômeno atinge níveis críticos em setores operacionais — como no varejo supermercadista (com turnover podendo chegar a 65%) e na agropecuária (superando 50%) — e em regiões com forte presença dessas atividades.
          </p>

          <h3>
            Gerando impactos como:
          </h3>
          <p>
            <b>- Perda Financeira:</b> Rescisões constantes, custos elevados com novos processos seletivos e gastos frequentes com treinamento. 
          </p>
          <p>
            <b>- Perda Operacional:</b> Queda na produtividade do "chão de loja", desfalque na reposição, piora no atendimento ao cliente e equipes sobrecarregadas. 
          </p>
          
          <h2 style={{ color: 'var(--azul-claro)', marginTop: 0 }}>
            Público-alvo
          </h2>
          <p>
            O público-alvo da nossa solução é composto por pequenas e médias empresas que enfrentam os custos e os impactos operacionais da alta rotatividade de talentos. Nosso foco está em organizações com estruturas de RH já estabelecidas, mas que lidam com ruídos de comunicação e desalinhamentos de expectativas entre a gestão e as equipes.
          </p>
          <p>
            Atendemos diretamente aos anseios de CEOs, Diretores Executivos e Líderes de RH (CHROs) que buscam estancar a perda de produtividade e os prejuízos financeiros causados pelo turnover constante. Esses decisores enfrentam a insatisfação silenciosa dos colaboradores e precisam de uma ponte estratégica para alinhar a visão da empresa às necessidades reais dos contratados. 
          </p>
          <p>
            Em suma, nosso cliente ideal é a organização que sofre da perda de retenção de talentos constante e procura entender a relação entre contratado e contratante. Focando na área de varejo e departamento, sendo elas empresas de pequeno ou médio porte.
          </p>

          <h2 style={{ color: 'var(--azul-claro)', marginTop: 0 }}>
            Solução
          </h2>
          <p>
            Para solucionar esse problema, sugerimos a criação do site Bússola Rh. Por meio dele as organizações podem diagnosticar problemas que aumentam ou causam a alta rotatividade de colaboradores na organização, possibilitando resolução desse problema de forma mais eficiente e com menos custo. Desse modo trabalhamos em conjunto para otimizar custos, melhorar o QVT e o Employer Branding, trazendo uma solução que perdura e beneficia desde os gestores aos clientes.
          </p>
          <p>
            Nossa operação funciona em colaboração com as organizações, por meio de nossas pesquisas de satisfação e dados coletados dentro desse ambiente. Com base nisso, podemos identificar possíveis falhas no relacionamento com os funcionários. Um relatório será encaminhado para a companhia explanando seus déficits, seus pontos para melhora e seus acertos. Após isso um plano será traçado para direcionar seu modo de atuação no âmbito de Recursos Humanos configurando uma mudança no tratamento, relacionamento, integração e treinamento dos associados.
          </p>
          
          {/* ========================================================= */}
        </div>

        {/* Rodapé fixo fora do bloco de texto com o botão de fechar */}
        <div style={{
          padding: '18px 30px',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          justifyContent: 'flex-end',
          backgroundColor: 'rgba(0, 0, 0, 0.15)'
        }}>
          <button
            onClick={onClose}
            style={{
              padding: '12px 28px',
              borderRadius: '8px',
              fontWeight: 600,
              cursor: 'pointer',
              border: 'none',
              fontSize: '1rem',
              backgroundColor: 'var(--vermelho)',
              color: '#ffffff'
            }}
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}