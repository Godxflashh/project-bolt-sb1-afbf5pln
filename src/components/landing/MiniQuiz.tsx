import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, RotateCcw, Brain } from 'lucide-react';

const quizQuestions = [
  {
    id: 1,
    question: "What is the ideal duration for hand washing to effectively remove germs?",
    options: [
      { id: 'a', text: '5-10 seconds', correct: false },
      { id: 'b', text: '20 seconds', correct: true },
      { id: 'c', text: '1 minute', correct: false },
      { id: 'd', text: '30 seconds', correct: false }
    ],
    explanation: "The CDC recommends washing hands for at least 20 seconds (about the time it takes to hum 'Happy Birthday' twice) to effectively remove germs and bacteria.",
    category: "Hygiene"
  },
  {
    id: 2,
    question: "Which of these is a common early warning sign of a heart attack?",
    options: [
      { id: 'a', text: 'Sudden headache', correct: false },
      { id: 'b', text: 'Chest discomfort or pain', correct: true },
      { id: 'c', text: 'Leg cramps', correct: false },
      { id: 'd', text: 'Blurred vision', correct: false }
    ],
    explanation: "Chest discomfort or pain is the most common symptom of a heart attack. It may feel like pressure, squeezing, fullness, or pain in the center of the chest.",
    category: "Emergency Care"
  },
  {
    id: 3,
    question: "How many hours of sleep do adults typically need for optimal health?",
    options: [
      { id: 'a', text: '5-6 hours', correct: false },
      { id: 'b', text: '7-9 hours', correct: true },
      { id: 'c', text: '10-11 hours', correct: false },
      { id: 'd', text: '4-5 hours', correct: false }
    ],
    explanation: "Most adults need 7-9 hours of quality sleep per night for optimal physical health, mental well-being, and cognitive function.",
    category: "Sleep Health"
  }
];

export default function MiniQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);

  const handleAnswerSelect = (optionId) => {
    if (selectedAnswer) return; // Prevent changing answer
    
    setSelectedAnswer(optionId);
    setShowResult(true);
    setQuestionsAnswered(prev => prev + 1);
    
    const question = quizQuestions[currentQuestion];
    const selectedOption = question.options.find(opt => opt.id === optionId);
    
    if (selectedOption.correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      // Quiz completed - could show final score or reset
      handleReset();
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuestionsAnswered(0);
  };

  const question = quizQuestions[currentQuestion];

  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl font-black text-white mb-6">
            Health <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Quiz</span>
          </h2>
          <p className="text-xl text-slate-300">
            Test your health knowledge with our interactive daily quiz
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl"></div>
          
          <div className="relative bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-3xl p-8">
            {/* Quiz Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-2xl">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Daily Health Quiz</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 px-3 py-1 rounded-full text-sm font-medium">
                      {question.category}
                    </span>
                    <span className="text-slate-400 text-sm font-mono">
                      Question {currentQuestion + 1} of {quizQuestions.length}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-2xl font-bold text-teal-400">{score}</div>
                  <div className="text-xs text-slate-400">Score</div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05, rotate: 180 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleReset}
                  className="bg-slate-700/50 hover:bg-slate-600/50 p-3 rounded-xl transition-colors"
                >
                  <RotateCcw className="h-5 w-5 text-slate-300" />
                </motion.button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between text-sm text-slate-400 mb-2">
                <span>Progress</span>
                <span>{Math.round(((currentQuestion + 1) / quizQuestions.length) * 100)}%</span>
              </div>
              <div className="bg-slate-700 rounded-full h-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full"
                ></motion.div>
              </div>
            </div>

            {/* Question */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="mb-8"
              >
                <h4 className="text-2xl font-bold text-white mb-8 leading-relaxed">
                  {question.question}
                </h4>

                <div className="grid gap-4">
                  {question.options.map((option) => {
                    const isSelected = selectedAnswer === option.id;
                    const isCorrect = option.correct;
                    const isWrong = isSelected && !isCorrect && showResult;
                    
                    let buttonClass = 'bg-slate-700/50 hover:bg-slate-600/50 border-slate-600';
                    
                    if (showResult && isCorrect) {
                      buttonClass = 'bg-emerald-500/20 border-emerald-500 text-emerald-300';
                    } else if (isWrong) {
                      buttonClass = 'bg-red-500/20 border-red-500 text-red-300';
                    } else if (isSelected) {
                      buttonClass = 'bg-teal-500/20 border-teal-500 text-teal-300';
                    }

                    return (
                      <motion.button
                        key={option.id}
                        whileHover={{ scale: showResult ? 1 : 1.02 }}
                        whileTap={{ scale: showResult ? 1 : 0.98 }}
                        onClick={() => handleAnswerSelect(option.id)}
                        disabled={showResult}
                        className={`w-full p-4 rounded-2xl border-2 transition-all duration-300 text-left flex items-center justify-between ${buttonClass}`}
                      >
                        <span className="text-lg">{option.text}</span>
                        {showResult && (
                          <div className="flex items-center gap-2">
                            {isCorrect ? (
                              <CheckCircle className="h-6 w-6 text-emerald-400" />
                            ) : isSelected ? (
                              <XCircle className="h-6 w-6 text-red-400" />
                            ) : null}
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Explanation */}
            <AnimatePresence>
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="mb-8 bg-slate-700/30 rounded-2xl p-6"
                >
                  <h5 className="text-lg font-bold text-white mb-3">Explanation</h5>
                  <p className="text-slate-300 leading-relaxed">{question.explanation}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Next Button */}
            <AnimatePresence>
              {showResult && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center"
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNextQuestion}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-2xl font-bold text-lg hover:shadow-lg hover:shadow-purple-500/25 transition-shadow"
                  >
                    {currentQuestion < quizQuestions.length - 1 ? 'Next Question' : 'Try Again'}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Quiz Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-slate-700/30 to-slate-800/30 backdrop-blur-xl border border-slate-700 rounded-2xl p-6">
            <h4 className="text-lg font-bold text-white mb-4">🏆 Today's Quiz Stats</h4>
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-black text-purple-400">{score}</div>
                <div className="text-sm text-slate-300">Your Score</div>
              </div>
              <div>
                <div className="text-2xl font-black text-pink-400">2,847</div>
                <div className="text-sm text-slate-300">People Played</div>
              </div>
              <div>
                <div className="text-2xl font-black text-teal-400">67%</div>
                <div className="text-sm text-slate-300">Average Score</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}