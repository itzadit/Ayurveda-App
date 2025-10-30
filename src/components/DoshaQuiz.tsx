import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, X, TreePine } from 'lucide-react';
import { doshaQuestions } from '../data/questions';
import { DoshaResult } from '../types';

interface DoshaQuizProps {
  onComplete: (result: DoshaResult) => void;
}

export default function DoshaQuiz({ onComplete }: DoshaQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(doshaQuestions.length).fill(-1));

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
    
    // Auto-advance to next question after a short delay
    if (currentQuestion < doshaQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 600);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < doshaQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateResult = () => {
    const scores = { vata: 0, pitta: 0, kapha: 0 };
    
    answers.forEach((answerIndex, questionIndex) => {
      if (answerIndex !== -1) {
        const question = doshaQuestions[questionIndex];
        const selectedAnswer = question.answers[answerIndex];
        scores[selectedAnswer.dosha] += selectedAnswer.score;
      }
    });

    const dominant = Object.entries(scores).reduce((a, b) => 
      scores[a[0] as keyof typeof scores] > scores[b[0] as keyof typeof scores] ? a : b
    )[0] as keyof typeof scores;

    onComplete({
      dominantDosha: dominant,
      doshaScores: scores,
      completedQuestionnaire: true
    });
  };

  const progress = ((currentQuestion + 1) / doshaQuestions.length) * 100;
  const isAnswered = answers[currentQuestion] !== -1;
  const allAnswered = answers.every(answer => answer !== -1);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 z-50 overflow-y-auto">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-amber-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-orange-200/30 rounded-full blur-2xl animate-pulse delay-300"></div>
        <div className="absolute bottom-40 left-20 w-40 h-40 bg-red-200/20 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      <div className="min-h-screen pb-32">
        <div className="container mx-auto px-8 py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mr-6 shadow-2xl border-4 border-amber-200/50">
                <TreePine className="w-8 h-8 text-amber-700" />
              </div>
              <h1 className="text-4xl font-bold text-amber-900">Sacred Dosha Assessment</h1>
            </div>
            <p className="text-amber-700 text-2xl font-bold">Question {currentQuestion + 1} of {doshaQuestions.length}</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-16 max-w-3xl mx-auto">
            <div className="w-full bg-amber-200/50 rounded-full h-4 shadow-inner border-2 border-amber-300/50">
              <div 
                className="bg-gradient-to-r from-amber-600 to-orange-600 h-4 rounded-full transition-all duration-700 ease-out shadow-lg"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Question Card */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-white via-amber-50 to-orange-50 rounded-3xl p-12 md:p-16 shadow-2xl border-4 border-amber-200/50 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-12 leading-relaxed text-center">
                {doshaQuestions[currentQuestion].question}
              </h2>

              <div className="space-y-4">
                {doshaQuestions[currentQuestion].answers.map((answer, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    className={`w-full text-left p-8 rounded-2xl border-4 transition-all duration-300 transform hover:scale-[1.02] ${
                      answers[currentQuestion] === index
                        ? 'bg-gradient-to-r from-amber-100 to-orange-100 border-amber-400 shadow-xl scale-[1.02]'
                        : 'bg-white border-amber-200/50 hover:bg-amber-50 hover:border-amber-300 shadow-lg'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-amber-900 text-xl leading-relaxed pr-6 font-medium">
                        {answer.text}
                      </span>
                      {answers[currentQuestion] === index && (
                        <CheckCircle className="w-7 h-7 text-amber-600 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <button
                onClick={prevQuestion}
                disabled={currentQuestion === 0}
                className={`flex items-center gap-3 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 ${
                  currentQuestion === 0
                    ? 'text-amber-400 cursor-not-allowed'
                    : 'text-amber-700 hover:text-amber-900 hover:bg-white/70 shadow-lg hover:shadow-xl'
                }`}
              >
                <ArrowLeft className="w-5 h-5" />
                Previous
              </button>

              {currentQuestion === doshaQuestions.length - 1 ? (
                <button
                  onClick={calculateResult}
                  disabled={!allAnswered}
                  className={`flex items-center gap-3 px-12 py-5 rounded-full font-bold text-xl transition-all duration-300 ${
                    allAnswered
                      ? 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-2xl hover:shadow-3xl transform hover:scale-105 border-2 border-amber-500'
                      : 'bg-amber-200 text-amber-500 cursor-not-allowed'
                  }`}
                >
                  Complete Sacred Journey
                  <CheckCircle className="w-6 h-6" />
                </button>
              ) : (
                <button
                  onClick={nextQuestion}
                  disabled={!isAnswered}
                  className={`flex items-center gap-3 px-10 py-5 rounded-full font-bold text-xl transition-all duration-300 ${
                    isAnswered
                      ? 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-2xl hover:shadow-3xl transform hover:scale-105 border-2 border-amber-500'
                      : 'bg-amber-200 text-amber-500 cursor-not-allowed'
                  }`}
                >
                  Next
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}