
import React from 'react';
import HeroSlider from '../components/HeroSlider';
import QuestionMarkIcon from '../components/icons/QuestionMarkIcon';

const HomePage: React.FC = () => {
  return (
    <div className="relative">
      <HeroSlider />
      <button className="fixed bottom-6 right-6 bg-blue-500 hover:bg-blue-600 text-white rounded-full p-4 shadow-lg transition-transform hover:scale-110 focus:outline-none z-40">
        <QuestionMarkIcon className="h-6 w-6" />
      </button>
    </div>
  );
};

export default HomePage;
