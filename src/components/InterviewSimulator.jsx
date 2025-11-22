import { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, MessageSquare, Eye, EyeOff, Star } from 'lucide-react';
import Button from './Button';
import { mockInterviewQuestions } from '../data/mockData';

const InterviewSimulator = () => {
    const [mainCategory, setMainCategory] = useState('general');
    const [subCategory, setSubCategory] = useState('M&A');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showAnswer, setShowAnswer] = useState(false);
    const [rating, setRating] = useState(0);

    // Determine current questions based on category selection
    const questions = mainCategory === 'general'
        ? mockInterviewQuestions.general
        : mockInterviewQuestions.technical[subCategory];

    const currentQuestion = questions[currentIndex];

    // Reset index when switching categories
    useEffect(() => {
        setCurrentIndex(0);
        setShowAnswer(false);
        setRating(0);
    }, [mainCategory, subCategory]);

    const handleNext = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(prev => prev + 1);
            setShowAnswer(false);
            setRating(0);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
            setShowAnswer(false);
            setRating(0);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            {/* Main Category Tabs */}
            <div className="flex justify-center mb-8">
                <div className="bg-slate-100 p-1 rounded-xl inline-flex">
                    <button
                        onClick={() => setMainCategory('general')}
                        className={`px-6 py-2 rounded-lg font-medium transition-all ${mainCategory === 'general'
                                ? 'bg-white text-blue-600 shadow-sm'
                                : 'text-slate-500 hover:text-slate-900'
                            }`}
                    >
                        General Questions
                    </button>
                    <button
                        onClick={() => setMainCategory('technical')}
                        className={`px-6 py-2 rounded-lg font-medium transition-all ${mainCategory === 'technical'
                                ? 'bg-white text-blue-600 shadow-sm'
                                : 'text-slate-500 hover:text-slate-900'
                            }`}
                    >
                        Technical Questions
                    </button>
                </div>
            </div>

            {/* Sub Category Tabs (Only for Technical) */}
            {mainCategory === 'technical' && (
                <div className="flex space-x-2 overflow-x-auto pb-4 mb-6 justify-center">
                    {Object.keys(mockInterviewQuestions.technical).map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSubCategory(cat)}
                            className={`
                                px-4 py-2 rounded-lg font-medium capitalize transition-colors whitespace-nowrap border
                                ${subCategory === cat
                                    ? 'bg-blue-50 border-blue-200 text-blue-700'
                                    : 'bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-900 border-slate-200'
                                }
                            `}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            )}

            {/* Question Card */}
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <div className="p-8">
                    <div className="flex justify-between items-start mb-6">
                        <span className="px-3 py-1 bg-slate-100 text-slate-600 text-sm font-medium rounded-full uppercase tracking-wider border border-slate-200">
                            Question {currentIndex + 1} of {questions.length}
                        </span>
                        <MessageSquare className="w-6 h-6 text-slate-400" />
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900 mb-8 leading-relaxed">
                        {currentQuestion.question}
                    </h2>

                    {/* Answer Section */}
                    <div className={`
                        rounded-xl transition-all duration-500 overflow-hidden
                        ${showAnswer ? 'bg-emerald-50 border border-emerald-200 p-6 opacity-100' : 'h-0 opacity-0'}
                    `}>
                        <h3 className="text-sm font-bold text-emerald-600 uppercase tracking-wider mb-3">
                            Model Answer / Key Points
                        </h3>
                        <p className="text-slate-700 leading-relaxed">
                            {currentQuestion.modelAnswer}
                        </p>
                    </div>

                    {!showAnswer && (
                        <div className="h-32 flex items-center justify-center bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
                            <p className="text-slate-500 text-sm">Think about your answer, then reveal the model response.</p>
                        </div>
                    )}
                </div>

                {/* Controls */}
                <div className="bg-slate-50 px-8 py-6 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center space-x-2">
                        <Button
                            variant="outline"
                            onClick={() => setShowAnswer(!showAnswer)}
                            className="w-full md:w-auto border-slate-300 text-slate-600 hover:bg-white hover:text-slate-900 hover:border-slate-400"
                        >
                            {showAnswer ? (
                                <>
                                    <EyeOff className="w-4 h-4 mr-2" />
                                    Hide Answer
                                </>
                            ) : (
                                <>
                                    <Eye className="w-4 h-4 mr-2" />
                                    Reveal Answer
                                </>
                            )}
                        </Button>

                        {showAnswer && (
                            <div className="flex items-center space-x-1 ml-4">
                                <span className="text-sm text-slate-500 mr-2">Rate yourself:</span>
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        onClick={() => setRating(star)}
                                        className={`transition-colors ${rating >= star ? 'text-yellow-400' : 'text-slate-300 hover:text-slate-400'}`}
                                    >
                                        <Star className="w-5 h-5 fill-current" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="flex items-center space-x-3 w-full md:w-auto">
                        <Button
                            variant="secondary"
                            onClick={handlePrev}
                            disabled={currentIndex === 0}
                            className="flex-1 md:flex-none bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:text-slate-900"
                        >
                            <ChevronLeft className="w-4 h-4 mr-1" />
                            Prev
                        </Button>
                        <Button
                            onClick={handleNext}
                            disabled={currentIndex === questions.length - 1}
                            className="flex-1 md:flex-none"
                        >
                            Next
                            <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InterviewSimulator;
