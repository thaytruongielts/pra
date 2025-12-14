import React from 'react';
import { Trophy, RotateCcw, Award, CheckCircle, XCircle } from 'lucide-react';

interface ResultCardProps {
  score: number;
  total: number;
  onRestart: () => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ score, total, onRestart }) => {
  const percentage = (score / total) * 100;
  let message = '';
  let colorClass = '';

  if (percentage >= 80) {
    message = 'Xuất sắc! 🎉';
    colorClass = 'text-green-600';
  } else if (percentage >= 50) {
    message = 'Làm tốt lắm! 👍';
    colorClass = 'text-blue-600';
  } else {
    message = 'Cố gắng hơn nhé! 💪';
    colorClass = 'text-orange-600';
  }

  const scoreScale10 = (score / total) * 10;

  return (
    <div className="w-full max-w-lg mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden text-center p-8 md:p-12 animate-fade-in">
      <div className="flex justify-center mb-6">
        <div className={`p-6 rounded-full bg-opacity-10 ${percentage >= 80 ? 'bg-green-500' : percentage >= 50 ? 'bg-blue-500' : 'bg-orange-500'}`}>
          <Trophy className={`w-16 h-16 ${colorClass}`} />
        </div>
      </div>
      
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Kết quả của bạn</h2>
      <p className={`text-xl font-medium mb-8 ${colorClass}`}>{message}</p>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
          <div className="flex items-center justify-center text-gray-500 mb-2">
            <CheckCircle className="w-5 h-5 mr-1 text-green-500" /> Đúng
          </div>
          <span className="text-2xl font-bold text-gray-800">{score}</span>
        </div>
        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
          <div className="flex items-center justify-center text-gray-500 mb-2">
            <XCircle className="w-5 h-5 mr-1 text-red-500" /> Sai
          </div>
          <span className="text-2xl font-bold text-gray-800">{total - score}</span>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 mb-8 border border-blue-100">
         <span className="block text-gray-600 text-sm font-semibold uppercase tracking-wider mb-1">Điểm số (Thang 10)</span>
         <span className="text-5xl font-extrabold text-blue-600">{scoreScale10.toFixed(1)}</span>
         <span className="text-xl text-blue-400 font-medium">/ 10</span>
      </div>

      <button
        onClick={onRestart}
        className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center transition-all shadow-lg hover:shadow-xl transform active:scale-98"
      >
        <RotateCcw className="mr-2 w-5 h-5" />
        Làm lại bài tập
      </button>
    </div>
  );
};

export default ResultCard;