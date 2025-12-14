import React from 'react';
import { Question } from '../types';
import { Check, X, ArrowRight } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onNext: () => void;
  onAnswer: (isCorrect: boolean) => void;
  isFinished: boolean;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionNumber,
  totalQuestions,
  onNext,
  onAnswer,
  isFinished,
}) => {
  const [selectedOption, setSelectedOption] = React.useState<number | null>(null);
  const [isAnswered, setIsAnswered] = React.useState(false);

  // Reset state when question changes
  React.useEffect(() => {
    setSelectedOption(null);
    setIsAnswered(false);
  }, [question]);

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    
    setSelectedOption(index);
    setIsAnswered(true);
    
    const isCorrect = index === question.a;
    onAnswer(isCorrect);
  };

  const getOptionStyle = (index: number) => {
    if (!isAnswered) {
      return "bg-white border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-700";
    }

    // Only highlight the selected option
    if (selectedOption === index) {
      return index === question.a
        ? "bg-green-100 border-2 border-green-500 text-green-800"
        : "bg-red-100 border-2 border-red-500 text-red-800";
    }

    // For non-selected options, keep them plain/disabled to avoid revealing the correct answer
    return "bg-gray-50 border-2 border-gray-200 text-gray-400 opacity-60";
  };

  const getIcon = (index: number) => {
    if (!isAnswered) return <span className="w-6 h-6 flex items-center justify-center font-bold text-sm bg-gray-100 rounded-full text-gray-600 mr-3">{String.fromCharCode(65 + index)}</span>;
    
    // Only show check/x for the selected option
    if (selectedOption === index) {
      return index === question.a 
        ? <Check className="w-6 h-6 text-green-600 mr-3" />
        : <X className="w-6 h-6 text-red-600 mr-3" />;
    }

    return <span className="w-6 h-6 flex items-center justify-center font-bold text-sm bg-gray-100 rounded-full text-gray-400 mr-3">{String.fromCharCode(65 + index)}</span>;
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300">
      <div className="bg-blue-600 px-6 py-4 flex justify-between items-center text-white">
        <h2 className="font-bold text-lg">Câu hỏi {questionNumber} <span className="text-blue-200 font-normal">/ {totalQuestions}</span></h2>
        <div className="text-sm font-medium bg-blue-700 px-3 py-1 rounded-full">
          English Review
        </div>
      </div>

      <div className="p-6 md:p-8">
        <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-8 leading-relaxed">
          {question.q}
        </h3>

        <div className="space-y-4">
          {question.ops.map((option, index) => (
            <button
              key={index}
              disabled={isAnswered}
              onClick={() => handleOptionClick(index)}
              className={`w-full text-left p-4 rounded-xl flex items-center transition-all duration-200 ${getOptionStyle(index)}`}
            >
              <div className="flex-shrink-0">
                {getIcon(index)}
              </div>
              <span className="font-medium text-lg">{option}</span>
            </button>
          ))}
        </div>

        {isAnswered && (
          <div className="mt-8 animate-fade-in-up">
            <div className={`p-4 rounded-xl mb-6 flex items-center ${selectedOption === question.a ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
              {selectedOption === question.a ? (
                 <>
                   <Check className="w-6 h-6 mr-2" />
                   <span className="font-bold">Chính xác!</span>
                 </>
              ) : (
                <>
                  <X className="w-6 h-6 mr-2" />
                  <span className="font-bold">Sai rồi!</span>
                </>
              )}
            </div>
            
            {!isFinished && (
              <button
                onClick={onNext}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center transition-colors shadow-lg hover:shadow-xl transform active:scale-98"
              >
                Câu tiếp theo <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            )}

            {isFinished && (
               <button
               onClick={onNext}
               className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center transition-colors shadow-lg hover:shadow-xl"
             >
               Xem kết quả <ArrowRight className="ml-2 w-5 h-5" />
             </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionCard;