import { useState } from "react";
import Navbar from "../components/Navbar";

export default function TestsPage() {
  const [results, setResults] = useState({});
  const [answers, setAnswers] = useState({});

  const tests = [
    {
      id: 1,
      question: "Что такое React?",
      options: ["Язык программирования", "JavaScript библиотека", "База данных"],
      correct: 1
    },
    {
      id: 2,
      question: "Что такое useState?",
      options: ["Компонент", "Хук для состояния", "CSS свойство"],
      correct: 1
    },
    {
      id: 3,
      question: "Что такое props?",
      options: ["Переменная", "Свойства компонента", "Функция"],
      correct: 1
    },
    {
      id: 4,
      question: "Что такое useEffect?",
      options: ["Хук для эффектов", "Стиль CSS", "HTML тег"],
      correct: 0
    },
    {
      id: 5,
      question: "Что такое JSX?",
      options: ["Язык программирования", "Синтаксис для React", "База данных"],
      correct: 1
    }
  ];

  const checkAnswer = (testId) => {
    const test = tests.find(t => t.id === testId);
    const userAnswer = parseInt(answers[testId]);

    if (userAnswer === undefined) {
      alert("Выберите ответ!");
      return;
    }

    const isCorrect = userAnswer === test.correct;

    setResults({
      ...results,
      [testId]: {
        correct: isCorrect,
        message: isCorrect 
          ? "✅ Правильно!" 
          : `❌ Неправильно. Правильный ответ: ${test.options[test.correct]}`
      }
    });
  };

  const resetTest = (testId) => {
    const newAnswers = { ...answers };
    const newResults = { ...results };
    delete newAnswers[testId];
    delete newResults[testId];
    setAnswers(newAnswers);
    setResults(newResults);
  };

  const resetAllTests = () => {
    setAnswers({});
    setResults({});
  };

  const correctCount = Object.values(results).filter(r => r.correct).length;
  const totalAnswered = Object.keys(results).length;

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3>📝 Тесты по программированию</h3>
          {totalAnswered > 0 && (
            <div>
              <span className="badge bg-primary me-2">
                Результат: {correctCount} из {totalAnswered}
              </span>
              <button 
                className="btn btn-outline-secondary btn-sm"
                onClick={resetAllTests}
              >
                Сбросить всё
              </button>
            </div>
          )}
        </div>

        {tests.map((test) => {
          const showResult = results[test.id];
          const userAnswer = answers[test.id];

          return (
            <div key={test.id} className="card mb-3 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">
                  Вопрос {test.id}: {test.question}
                </h5>

                {test.options.map((option, idx) => {
                  const isCorrectAnswer = idx === test.correct;
                  const isUserAnswer = userAnswer === String(idx);

                  return (
                    <div key={idx} className="form-check mb-2">
                      <input
                        className="form-check-input"
                        type="radio"
                        name={`test-${test.id}`}
                        id={`test-${test.id}-opt-${idx}`}
                        checked={isUserAnswer}
                        disabled={showResult}
                        onChange={() =>
                          setAnswers({
                            ...answers,
                            [test.id]: String(idx)
                          })
                        }
                      />
                      <label 
                        className="form-check-label" 
                        htmlFor={`test-${test.id}-opt-${idx}`}
                      >
                        {option}
                        {showResult && isCorrectAnswer && (
                          <span className="badge bg-success ms-2">
                            ✓ Правильный ответ
                          </span>
                        )}
                        {showResult && isUserAnswer && !isCorrectAnswer && (
                          <span className="badge bg-danger ms-2">
                            ✗ Ваш выбор
                          </span>
                        )}
                      </label>
                    </div>
                  );
                })}

                {showResult && (
                  <div 
                    className={`alert ${showResult.correct ? 'alert-success' : 'alert-danger'} mt-3 mb-2`}
                    role="alert"
                  >
                    {showResult.message}
                  </div>
                )}

                <div className="d-flex justify-content-between align-items-center mt-3">
                  {!showResult ? (
                    <button
                      className="btn btn-primary"
                      onClick={() => checkAnswer(test.id)}
                    >
                      Проверить ответ
                    </button>
                  ) : (
                    <button
                      className="btn btn-outline-secondary"
                      onClick={() => resetTest(test.id)}
                    >
                      Попробовать снова
                    </button>
                  )}

                  {showResult && (
                    <span className={`badge ${showResult.correct ? 'bg-success' : 'bg-danger'}`}>
                      {showResult.correct ? 'Правильно ✓' : 'Неправильно ✗'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}