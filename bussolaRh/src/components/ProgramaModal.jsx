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
          <h2 style={{ margin: 0, color: 'var(--texto-principal)', fontSize: '1.6rem' }}>
            Conheça Nosso Programa
          </h2>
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

          <h1 style={{ color: 'var(--azul-claro)', marginTop: 0 }}>
            Capitulo 1 (trecho da Bíblia pra testar)
          </h1>
          <p>
            De onde viemos, por que o mundo é marcado pelo sofrimento e como Deus começou a restaurar a criação? Gênesis é o livro das origens. Ele não responde a essas perguntas com tratados teóricos, mas com narrativas fundamentais sobre Deus, a humanidade e as primeiras alianças.

            No cânone bíblico, Gênesis abre o Pentateuco (a Torá judaica). A tradição judaico-cristã atribui historicamente a redação substancial do livro a Moisés, transmitida durante o êxodo de Israel. Entre os estudiosos contemporâneos, há debate sobre etapas de composição e compilação de tradições orais e escritas ao longo dos séculos. Para os primeiros leitores israelitas, que se preparavam para entrar na terra prometida, o livro cumpria um papel claro: explicar quem era o Deus que os tirou do Egito e qual era a vocação histórica daquela família entre as nações.

            A ideia central de Gênesis é que o Deus criador escolhe intervir em um mundo corrompido pela desobediência humana, elegendo uma família específica para ser o canal de bênção e redenção para toda a terra.

            E abençoarei os que te abençoarem, e amaldiçoarei os que te amaldiçoarem; e em ti serão benditas todas as famílias da terra.
            Gênesis 12:3 (ACF)
            Como o livro se divide

            Composto por 50 capítulos, Gênesis se organiza claramente em dois grandes blocos articulados pela expressão hebraica toledot ("esta é a história de..." ou "estas são as gerações de..."), que ocorre dez vezes ao longo do texto:

            1. A história primordial (capítulos 1 a 11): Narrativas que cobrem as origens cósmicas e a humanidade primitiva. Apresenta a criação ordenada por Deus (capítulos 1 e 2), a ruptura do relacionamento com Deus pelo pecado e suas consequências imediatas (capítulos 3 a 5), o dilúvio e o recomeço com Noé (capítulos 6 a 9) e a dispersão dos povos na Torre de Babel (capítulos 10 e 11). A função deste bloco é mostrar a bondade original da criação, a universalidade do mal humano e a necessidade de intervenção divina.

            2. A história patriarcal (capítulos 12 a 50): O foco deixa de ser global e se estreita para uma única linhagem. Este bloco se desdobra em três ciclos biográficos centrais:

            O ciclo de Abraão e Isaque (capítulos 12 a 25): Deus chama Abrão em Harã e estabelece uma aliança incondicional, prometendo terra, descendência numerosa e bênção para todas as famílias da terra. O nascimento de Isaque confirma a fidelidade da promessa contra todas as probabilidades humanas.

            O ciclo de Jacó (capítulos 26 a 36): A promessa passa para Jacó, um filho mais novo marcado por engano e conflito familiar. Em Betel e no vau de Jaboque, Jacó é confrontado por Deus, recebe o nome de Israel e se torna o pai dos doze patriarcas que darão origem às tribos da nação.

            A história de José e a descida ao Egito (capítulos 37 a 50): Vendido pelos irmãos por inveja, José sobe ao poder no Egito pela providência silenciosa de Deus. O bloco explica como a família da promessa sobreviveu à fome e acabou habitando no Egito, preparando o cenário histórico para o livro de Êxodo.
            O que observar durante a leitura

            Ao ler Gênesis, repare em alguns temas e padrões narrativos que conduzem toda a teologia bíblica:

            A iniciativa da aliança: Deus sempre toma a dianteira. Ele chama, promete, estabelece sinais visíveis (como o arco-íris em Gênesis 9 e a circuncisão em Gênesis 17) e sustenta Seu juramento mesmo diante dos medos, mentiras e infidelidades dos patriarcas.

            A escolha improvável: A cultura do Antigo Oriente Médio privilegiava o primogênito. Em Gênesis, Deus constantemente subverte essa lógica humana: escolhe Abel em vez de Caim, Isaque em vez de Ismael, Jacó em vez de Esaú, Judá e José em vez de Rúben. A bênção não depende de mérito ou costume terreno, mas da graça soberana de Deus.

            A providência oculta: Enquanto nos primeiros capítulos Deus fala de forma direta e dramática, na história de José Ele atua nos bastidores da história humana. O sofrimento, a injustiça e a traição são transformados pelo próprio Deus em preservação de vida, como sintetiza Gênesis 50:20.
            Por onde começar

            Para compreender a lógica de toda a Escritura, o melhor ponto de partida é o capítulo 1, lendo em sequência até o capítulo 12. Os doze primeiros capítulos formam a moldura de onde brotam todas as alianças do restante da Bíblia.

            Caso precise de uma leitura mais narrativa e contínua sobre a fidelidade divina em meio a crises familiares e perdas, a história de José (capítulos 37 a 50) oferece uma narrativa coesa sobre providência e reconciliação.

            Gênesis responde de onde vem a esperança humana quando o projeto original parece arruinado. O caminho para compreender essa resposta começa nas primeiras palavras do capítulo 1.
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