import React from 'react';
import { Sparkles, Play, Sun, Wind, Flame, Leaf, Star, Heart, ArrowRight, TreePine } from 'lucide-react';
import { UserProfile } from '../types';

interface HomeProps {
  onStartAssessment: () => void;
  userProfile: UserProfile;
}

export default function Home({ onStartAssessment, userProfile }: HomeProps) {
  const getDoshaIcon = (dosha: string) => {
    switch (dosha) {
      case 'vata': return <Wind className="w-8 h-8 text-sky-600" />;
      case 'pitta': return <Flame className="w-8 h-8 text-orange-600" />;
      case 'kapha': return <Leaf className="w-8 h-8 text-emerald-600" />;
      default: return <Sparkles className="w-8 h-8 text-amber-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 pb-32">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-amber-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-orange-200/30 rounded-full blur-2xl"></div>
        <div className="absolute bottom-40 left-20 w-40 h-40 bg-red-200/20 rounded-full blur-3xl"></div>
      </div>

      {/* Hero Section */}
      <div className="relative px-8 pt-20 pb-16">
        <div className="text-center max-w-5xl mx-auto">
          <div className="w-28 h-28 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-10 shadow-xl border-4 border-amber-200/50">
            <TreePine className="w-14 h-14 text-amber-700" />
          </div>
          <h1 className="text-6xl md:text-7xl font-bold text-amber-900 mb-8 tracking-tight">
            Ayurveda
            <span className="block text-5xl md:text-6xl text-orange-700 font-extrabold mt-3">Wisdom</span>
          </h1>
          <p className="text-2xl text-amber-800 mb-14 leading-relaxed max-w-3xl mx-auto font-medium">
            Discover your unique constitution through ancient wisdom and natural harmony
          </p>
          
          <button
            onClick={onStartAssessment}
            className="group bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-12 py-5 rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 border-2 border-amber-500"
          >
            <div className="flex items-center">
              <Play className="w-6 h-6 mr-4 group-hover:scale-125 transition-transform" />
              {userProfile.completedQuestionnaire ? 'Retake Your Journey' : 'Begin Sacred Journey'}
            </div>
          </button>
        </div>
      </div>

      <div className="relative px-8 space-y-10 max-w-7xl mx-auto">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-white to-amber-50 rounded-3xl p-8 shadow-xl border-2 border-amber-200/50 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <Star className="w-10 h-10 mx-auto mb-4 text-amber-600" />
            <div className="text-3xl font-bold text-amber-900 mb-2">{userProfile.assessmentsCompleted}</div>
            <div className="text-amber-700 font-semibold">Sacred Assessments</div>
          </div>
          
          <div className="bg-gradient-to-br from-white to-orange-50 rounded-3xl p-8 shadow-xl border-2 border-orange-200/50 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <Sun className="w-10 h-10 mx-auto mb-4 text-orange-600" />
            <div className="text-3xl font-bold text-orange-900 mb-2">
              {userProfile.joinedDate ? Math.floor((Date.now() - new Date(userProfile.joinedDate).getTime()) / (1000 * 60 * 60 * 24)) : 0}
            </div>
            <div className="text-orange-700 font-semibold">Days of Wisdom</div>
          </div>

          {userProfile.dominantDosha && (
            <>
              <div className="bg-gradient-to-br from-white to-emerald-50 rounded-3xl p-8 shadow-xl border-2 border-emerald-200/50 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                {getDoshaIcon(userProfile.dominantDosha)}
                <div className="text-2xl font-bold text-emerald-900 mb-2 mt-4 capitalize">{userProfile.dominantDosha}</div>
                <div className="text-emerald-700 font-semibold">Your Essence</div>
              </div>
              
              <div className="bg-gradient-to-br from-white to-rose-50 rounded-3xl p-8 shadow-xl border-2 border-rose-200/50 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                <Heart className="w-10 h-10 mx-auto mb-4 text-rose-600" />
                <div className="text-3xl font-bold text-rose-900 mb-2">100%</div>
                <div className="text-rose-700 font-semibold">Harmony</div>
              </div>
            </>
          )}
        </div>

        {/* Welcome Card */}
        <div className="bg-gradient-to-br from-white via-amber-50 to-orange-50 rounded-3xl p-12 shadow-2xl border-4 border-amber-200/50">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-amber-900 mb-6">
              Welcome, {userProfile.name || 'Sacred Seeker'}
            </h2>
            <p className="text-amber-800 text-xl mb-10 leading-relaxed font-medium">
              {userProfile.completedQuestionnaire 
                ? `Your sacred journey continues with ${userProfile.dominantDosha?.toUpperCase()} as your guiding force`
                : 'Embark on your path to understanding your unique Ayurvedic constitution through ancient wisdom'
              }
            </p>
            <button
              onClick={onStartAssessment}
              className="bg-gradient-to-r from-amber-700 to-orange-700 hover:from-amber-800 hover:to-orange-800 text-white px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              <div className="flex items-center">
                <ArrowRight className="w-5 h-5 mr-3" />
                {userProfile.completedQuestionnaire ? 'Continue Journey' : 'Start Sacred Path'}
              </div>
            </button>
          </div>
        </div>

        {/* Dosha Cards */}
        <div className="space-y-6">
          <h3 className="text-4xl font-bold text-amber-900 text-center mb-12">The Sacred Three Doshas</h3>
          
          <div className="bg-gradient-to-r from-sky-50 to-blue-50 rounded-3xl p-10 shadow-xl border-4 border-sky-200/50 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-sky-100 to-blue-100 rounded-full flex items-center justify-center mr-6 shadow-lg">
                <Wind className="w-8 h-8 text-sky-700" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-sky-900">Vata</h3>
                <p className="text-sky-700 text-lg font-semibold">Sacred Energy of Movement</p>
              </div>
            </div>
            <p className="text-sky-800 leading-relaxed text-lg font-medium">
              The divine force governing breathing, circulation, and nervous system. Associated with creativity, quick thinking, and the winds of change.
            </p>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-3xl p-10 shadow-xl border-4 border-orange-200/50 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center mr-6 shadow-lg">
                <Flame className="w-8 h-8 text-orange-700" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-orange-900">Pitta</h3>
                <p className="text-orange-700 text-lg font-semibold">Sacred Energy of Transformation</p>
              </div>
            </div>
            <p className="text-orange-800 leading-relaxed text-lg font-medium">
              The divine fire governing digestion, metabolism, and body temperature. Associated with intelligence, focus, and the power of transformation.
            </p>
          </div>

          <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-3xl p-10 shadow-xl border-4 border-emerald-200/50 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-green-100 rounded-full flex items-center justify-center mr-6 shadow-lg">
                <Leaf className="w-8 h-8 text-emerald-700" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-emerald-900">Kapha</h3>
                <p className="text-emerald-700 text-lg font-semibold">Sacred Energy of Structure</p>
              </div>
            </div>
            <p className="text-emerald-800 leading-relaxed text-lg font-medium">
              The divine earth governing immunity, growth, and stability. Associated with calmness, endurance, and the strength of mountains.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}