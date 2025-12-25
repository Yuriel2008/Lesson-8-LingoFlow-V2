import React, { useState, useEffect } from 'react';
import { X, Check, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Lesson = ({ onExit }) => {
  // 1. EXPANDED DATA (4 Questions now)
  const rawQuestions = [
    {
      id: 1,
      question: "How do you say 'Hello'?",
      options: [
        { text: "Tạm biệt", correct: false },
        { text: "Xin chào", correct: true }, // Correct
        { text: "Cảm ơn", correct: false },
        { text: "Xin lỗi", correct: false },
      ]
    },
    {
      id: 2,
      question: "What does 'Cảm ơn' mean?",
      options: [
        { text: "Sorry", correct: false },
        { text: "Yes", correct: false },
        { text: "Thank you", correct: true }, // Correct
        { text: "No", correct: false },
      ]
    },
    {
      id: 3,
      question: "Translate: 'Good Morning'",
      options: [
        { text: "Chào buổi sáng", correct: true }, // Correct
        { text: "Chúc ngủ ngon", correct: false },
        { text: "Hẹn gặp lại", correct: false },
        { text: "Không có chi", correct: false },
      ]
    },
    {
      id: 4,
      question: "What is 'Tạm biệt'?",
      options: [
        { text: "Hello", correct: false },
        { text: "Please", correct: false },
        { text: "Good night", correct: false },
        { text: "Goodbye", correct: true }, // Correct
      ]
    }
  ];

  // State
  const [currentQ, setCurrentQ] = useState(0);
  const [currentOptions, setCurrentOptions] = useState([]); // Holds the SHUFFLED options
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [status, setStatus] = useState('idle'); // idle, correct, wrong

  // 2. THE SHUFFLE ENGINE (Randomizes positions)
  useEffect(() => {
    // Get the options for the current question
    const optionsToShuffle = [...rawQuestions[currentQ].options];
    
    // Fisher-Yates Shuffle Algorithm (The standard way to mix arrays)
    for (let i = optionsToShuffle.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [optionsToShuffle[i], optionsToShuffle[j]] = [optionsToShuffle[j], optionsToShuffle[i]];
    }
    
    setCurrentOptions(optionsToShuffle);
    setSelectedOptionIndex(null);
    setStatus('idle');
  }, [currentQ]); // Runs whenever we switch to a new question

  const handleCheck = () => {
    if (selectedOptionIndex === null) return;
    // Check if the *shuffled* option at the selected index is correct
    const isCorrect = currentOptions[selectedOptionIndex].correct;
    setStatus(isCorrect ? 'correct' : 'wrong');
  };

  const handleNext = () => {
    if (currentQ < rawQuestions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      onExit(); // Finish lesson
    }
  };

  const progress = ((currentQ + (status !== 'idle' ? 1 : 0)) / rawQuestions.length) * 100;

  // Prevent crash if options haven't loaded yet
  if (currentOptions.length === 0) return null;

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white relative overflow-hidden font-sans">
      
      {/* Header */}
      <div className="p-6 flex items-center gap-4 max-w-3xl mx-auto w-full">
        <button onClick={onExit} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <X className="w-6 h-6 text-slate-400" />
        </button>
        <div className="flex-1 h-3 bg-slate-800 rounded-full overflow-hidden">
          <motion.div 
            animate={{ width: `${progress}%` }}
            className="h-full bg-violet-600 rounded-full"
          />
        </div>
      </div>

      {/* Question Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 max-w-2xl mx-auto w-full">
        
        <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center">
          {rawQuestions[currentQ].question}
        </h2>

        {/* Answer Grid (Uses the SHUFFLED Options) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {currentOptions.map((opt, index) => (
            <button
              key={index}
              onClick={() => status === 'idle' && setSelectedOptionIndex(index)}
              className={`p-6 rounded-2xl border-2 text-lg font-medium transition-all mechanical-btn
                ${selectedOptionIndex === index 
                  ? 'border-violet-500 bg-violet-500/20 text-violet-300' 
                  : 'border-slate-700 bg-slate-800/50 hover:bg-slate-800 hover:border-slate-600'}
                
                ${/* Show Green if checked and correct */ ''}
                ${status === 'correct' && opt.correct ? '!bg-green-500/20 !border-green-500 !text-green-400' : ''}
                
                ${/* Show Red if checked and this was the wrong selection */ ''}
                ${status === 'wrong' && selectedOptionIndex === index ? '!bg-red-500/20 !border-red-500 !text-red-400' : ''}
              `}
            >
              {opt.text}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={`p-6 border-t border-white/10 transition-colors ${
        status === 'correct' ? 'bg-green-500/10 border-green-500/30' : 
        status === 'wrong' ? 'bg-red-500/10 border-red-500/30' : 'bg-slate-900'
      }`}>
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          
          <div>
            {status === 'correct' && (
              <div className="flex items-center gap-2 text-green-400 font-bold text-xl">
                <CheckCircle2 className="w-6 h-6" /> Excellent!
              </div>
            )}
            {status === 'wrong' && (
              <div className="text-red-400 font-bold text-xl">
                Incorrect.
              </div>
            )}
          </div>

          <button 
            onClick={status === 'idle' ? handleCheck : handleNext}
            disabled={selectedOptionIndex === null && status === 'idle'}
            className={`px-8 py-3 rounded-xl font-bold text-lg flex items-center gap-2 transition-all
              ${status === 'idle' 
                ? 'bg-violet-600 hover:bg-violet-500 text-white' 
                : status === 'correct' 
                  ? 'bg-green-500 hover:bg-green-400 text-slate-900'
                  : 'bg-red-500 hover:bg-red-400 text-white'}
              ${selectedOptionIndex === null && status === 'idle' ? 'opacity-50 cursor-not-allowed' : 'mechanical-btn'}
            `}
          >
            {status === 'idle' ? 'Check' : 'Continue'} <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

    </div>
  );
};

export default Lesson;