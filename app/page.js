'use client';

import { useEffect, useRef, useState } from 'react';

const questions = [
  { category: '🔢 Matemática', question: 'Uma caixa tem 24 lápis. Se eles forem divididos igualmente entre 6 crianças, quantos lápis cada uma recebe?', options: ['3 lápis', '4 lápis', '6 lápis', '8 lápis'], answer: 1, explanation: '24 dividido por 6 é igual a 4. Cada criança recebe 4 lápis.' },
  { category: '📚 Português', question: 'Na frase “A menina leu um livro”, qual palavra é um verbo?', options: ['menina', 'livro', 'um', 'leu'], answer: 3, explanation: '“Leu” é o verbo: indica a ação de ler.' },
  { category: '🌱 Ciências', question: 'Como se chama o processo pelo qual as plantas produzem seu próprio alimento usando a luz do Sol?', options: ['Fotossíntese', 'Evaporação', 'Digestão', 'Congelamento'], answer: 0, explanation: 'Na fotossíntese, as plantas usam a luz do Sol, água e gás carbônico para produzir seu alimento.' },
  { category: '🏛️ História', question: 'Quais povos já habitavam o território que hoje chamamos de Brasil antes da chegada dos portugueses em 1500?', options: ['Os romanos', 'Os vikings', 'Os povos indígenas', 'Os egípcios'], answer: 2, explanation: 'Diversos povos indígenas já habitavam esse território muito antes de 1500.' },
  { category: '🍰 Matemática', question: 'Um bolo foi dividido em 8 fatias iguais. Sophia comeu 2. Qual fração representa a parte do bolo que ela comeu?', options: ['2/8', '8/2', '6/8', '1/8'], answer: 0, explanation: 'Ela comeu 2 das 8 partes iguais: a fração é 2/8, que também equivale a 1/4.' },
];
const colors = ['#ff418c', '#7c3aed', '#06b6d4', '#fbbf24', '#22c55e'];

function createConfetti() {
  return Array.from({ length: 75 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    background: colors[i % colors.length],
    borderRadius: i % 2 ? '50%' : '2px',
    '--duration': `${3 + Math.random() * 3}s`,
    '--delay': `${-Math.random() * 6}s`,
    '--drift': `${Math.random() * 160 - 80}px`,
  }));
}

function Confetti() {
  const [pieces] = useState(createConfetti);

  return (
    <div id="confetti" aria-hidden="true">
      {pieces.map((style, index) => <span key={index} className="confetti" style={style} />)}
    </div>
  );
}

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [lost, setLost] = useState(false);
  const title = useRef(null);
  const played = useRef(false);
  const won = current === questions.length;
  const item = questions[current];

  useEffect(() => {
    if (played.current) title.current.focus();
  }, [current, lost]);

  function answer(index) {
    played.current = true;
    if (index === item.answer) setCurrent(current + 1);
    else setLost(true);
  }

  function restart() {
    setCurrent(0);
    setLost(false);
  }

  return (
    <>
      {won && <Confetti />}
      <main>
        <header>
          <span className="badge">🌈 MINI-GINCANA · 5º ANO</span>
          <h1>Desafio das 5 perguntas</h1>
          <p>Vamos nessa, Sophia? Acerte os 5 desafios<br />e libere uma surpresa especial! 🎁</p>
        </header>
        {won || lost ? (
          <section className="card result" aria-labelledby="result-title">
            <div className={won ? 'trophy' : 'mascot'} aria-hidden="true">{won ? '🏆' : '🐻💗'}</div>
            <h2 id="result-title" className={won ? 'prize-title' : undefined} tabIndex={-1} ref={title}>
              {won ? 'Parabéns Sophia! Você é 10!' : 'Ops, você errou! Tudo bem 💜'}
            </h2>
            <p>
              {won
                ? 'Você venceu os 5 desafios! Este festival de alegria é todinho seu. Você brilhou! 🎉'
                : `${item.explanation} Aprender também é tentar de novo. O ursinho está torcendo por você!`}
            </p>
            {won && <div className="stars" aria-hidden="true">🌟 ✨ 🌟</div>}
            <button className="primary" type="button" onClick={restart}>
              {won ? 'Jogar de novo' : 'Reiniciar a gincana'}
            </button>
          </section>
        ) : (
          <section className="card" aria-label="Desafio atual">
            <div className="progress" aria-label={`${current} de 5 desafios concluídos`}>
              {questions.map((_, index) => (
                <span key={index} className={`step ${index < current ? 'done' : index === current ? 'current' : ''}`} />
              ))}
            </div>
            <div className="eyebrow">DESAFIO {current + 1} DE 5 · {item.category}</div>
            <h2 id="question" tabIndex={-1} ref={title}>{item.question}</h2>
            <div className="options" role="group" aria-labelledby="question">
              {item.options.map((text, index) => (
                <button key={text} className="option" type="button" onClick={() => answer(index)}>
                  <span className="letter" aria-hidden="true">{'ABCD'[index]}</span>
                  <span>{text}</span>
                </button>
              ))}
            </div>
            <p className="hint">Leia com calma e escolha uma resposta. Você consegue! 💜</p>
          </section>
        )}
      </main>
    </>
  );
}
