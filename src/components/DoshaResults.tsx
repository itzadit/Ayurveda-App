import React from 'react';
import { Wind, Flame, Leaf, Star, CheckCircle, ArrowRight, Sparkles, Award, TreePine } from 'lucide-react';
import { UserProfile } from '../types';
import { doshaInfo } from '../data/doshas';

interface DoshaResultsProps {
  userProfile: UserProfile;
  onGoToProfile: () => void;
}

export default function DoshaResults({ userProfile, onGoToProfile }: DoshaResultsProps) {
  const getDoshaIcon = (dosha: string) => {
    switch (dosha) {
      case 'vata': return <Wind className="w-12 h-12 text-sky-600" />;
      case 'pitta': return <Flame className="w-12 h-12 text-orange-600" />;
      case 'kapha': return <Leaf className="w-12 h-12 text-emerald-600" />;
      default: return <Sparkles className="w-12 h-12 text-amber-600" />;
    }
  };

  const getDoshaColor = (dosha: string) => {
    switch (dosha) {
      case 'vata': return 'text-sky-600';
      case 'pitta': return 'text-orange-600';
      case 'kapha': return 'text-emerald-600';
      default: return 'text-amber-600';
    }
  };

  const getDoshaBg = (dosha: string) => {
    switch (dosha) {
      case 'vata': return 'bg-gradient-to-br from-sky-50 to-blue-50 border-sky-300';
      case 'pitta': return 'bg-gradient-to-br from-orange-50 to-red-50 border-orange-300';
      case 'kapha': return 'bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-300';
      default: return 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-300';
    }
  };

  if (!userProfile.dominantDosha) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center pb-32">
        <div className="text-center">
          <p className="text-2xl text-amber-800 font-medium">No sacred results available. Please take the assessment first.</p>
        </div>
      </div>
    );
  }

  const dominantDosha = userProfile.dominantDosha;
  const doshaData = doshaInfo[dominantDosha];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 pb-32">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-amber-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-orange-200/30 rounded-full blur-2xl animate-pulse delay-300"></div>
        <div className="absolute bottom-40 left-20 w-40 h-40 bg-red-200/20 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      {/* Celebration Header */}
      <div className="relative px-8 pt-20 pb-16">
        <div className="text-center max-w-5xl mx-auto">
          <div className="w-32 h-32 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl border-4 border-amber-200/50">
            {getDoshaIcon(dominantDosha)}
          </div>
          <h1 className="text-5xl font-bold text-amber-900 mb-6">Sacred Celebration!</h1>
          <h2 className="text-3xl text-amber-800 mb-6 font-bold">Your Sacred Dosha is</h2>
          <h3 className={`text-7xl font-extrabold mb-8 capitalize ${getDoshaColor(dominantDosha)}`}>
            {dominantDosha}
          </h3>
          <p className="text-2xl text-amber-800 max-w-4xl mx-auto leading-relaxed font-medium">
            {doshaData?.description}
          </p>
        </div>
      </div>

      <div className="relative px-8 space-y-10 max-w-5xl mx-auto">
        {/* Dosha Balance Chart */}
        {userProfile.doshaScores && (
          <div className="bg-gradient-to-br from-white via-amber-50 to-orange-50 rounded-3xl p-12 shadow-2xl border-4 border-amber-200/50">
            <h3 className="text-3xl font-bold text-amber-900 text-center mb-12 flex items-center justify-center">
              <TreePine className="w-8 h-8 mr-4" />
              Your Sacred Dosha Balance
            </h3>
            <div className="space-y-8">
              {Object.entries(userProfile.doshaScores).map(([dosha, score]) => {
                const total = Object.values(userProfile.doshaScores!).reduce((a, b) => a + b, 0);
                const percentage = Math.round((score / total) * 100);
                const isDominant = dosha === dominantDosha;
                
                return (
                  <div key={dosha} className={`p-8 rounded-3xl border-4 shadow-xl ${isDominant ? getDoshaBg(dosha) : 'bg-gradient-to-br from-white to-gray-50 border-gray-300'}`}>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center">
                        {getDoshaIcon(dosha)}
                        <div className="ml-6">
                          <h4 className={`text-2xl font-bold capitalize ${isDominant ? getDoshaColor(dosha) : 'text-gray-800'}`}>
                            {dosha}
                            {isDominant && <span className="ml-3 text-yellow-500 text-3xl">★</span>}
                          </h4>
                          <p className="text-gray-700 text-lg font-semibold">
                            {percentage}% of your sacred constitution
                          </p>
                        </div>
                      </div>
                      {isDominant && <Award className="w-8 h-8 text-yellow-500" />}
                    </div>
                    <div className="w-full bg-gray-300 rounded-full h-4 shadow-inner">
                      <div 
                        className={`${isDominant ? getDoshaColor(dosha).replace('text-', 'bg-') : 'bg-gray-500'} h-4 rounded-full transition-all duration-1000 ease-out shadow-lg`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Characteristics */}
        <div className="bg-gradient-to-br from-white to-rose-50 rounded-3xl p-12 shadow-2xl border-4 border-rose-200/50">
          <h3 className="text-3xl font-bold text-rose-900 mb-10 flex items-center">
            <Star className="w-8 h-8 mr-4 text-rose-600" />
            Your Sacred Characteristics
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {doshaData?.characteristics.map((trait, index) => (
              <div key={index} className="flex items-center p-6 bg-gradient-to-r from-rose-100 to-pink-100 rounded-2xl shadow-lg border-2 border-rose-200/50">
                <div className="w-3 h-3 bg-rose-600 rounded-full mr-6"></div>
                <span className="text-rose-900 font-semibold text-lg">{trait}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-gradient-to-br from-white to-emerald-50 rounded-3xl p-12 shadow-2xl border-4 border-emerald-200/50">
          <h3 className="text-3xl font-bold text-emerald-900 mb-10 flex items-center">
            <Sparkles className="w-8 h-8 mr-4 text-emerald-600" />
            Sacred Wisdom & Recommendations
          </h3>
          <div className="space-y-6">
            {doshaData?.recommendations.map((rec, index) => (
              <div key={index} className="flex items-start p-6 bg-gradient-to-r from-emerald-100 to-green-100 rounded-2xl shadow-lg border-2 border-emerald-200/50">
                <CheckCircle className="w-6 h-6 text-emerald-600 mr-6 mt-1 flex-shrink-0" />
                <span className="text-emerald-900 leading-relaxed font-semibold text-lg">{rec}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-2 gap-8">
          <button
            onClick={onGoToProfile}
            className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white p-8 rounded-3xl font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 border-2 border-amber-500"
          >
            <div className="flex items-center justify-center">
              <ArrowRight className="w-6 h-6 mr-4" />
              View Sacred Profile
            </div>
          </button>
          
          <div className="bg-gradient-to-br from-white to-green-50 rounded-3xl p-8 shadow-xl border-4 border-green-200/50 text-center">
            <CheckCircle className="w-12 h-12 mx-auto mb-6 text-green-600" />
            <h4 className="text-2xl font-bold text-green-900 mb-3">Sacred Journey Complete!</h4>
            <p className="text-green-800 font-semibold text-lg">Your sacred results have been preserved in your profile</p>
          </div>
        </div>
      </div>
    </div>
  );
}