import React from 'react';
import { Brain, Play, BookOpen, Clock, Target, CheckCircle, TreePine } from 'lucide-react';
import { UserProfile } from '../types';

interface AssessmentProps {
  onStartQuiz: () => void;
  userProfile: UserProfile;
}

export default function Assessment({ onStartQuiz, userProfile }: AssessmentProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 pb-32">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 right-16 w-28 h-28 bg-amber-200/30 rounded-full blur-2xl"></div>
        <div className="absolute bottom-32 left-16 w-36 h-36 bg-orange-200/20 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="relative px-8 pt-20 pb-16">
        <div className="text-center max-w-5xl mx-auto">
          <div className="w-24 h-24 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl border-4 border-amber-200/50">
            <Brain className="w-12 h-12 text-amber-700" />
          </div>
          <h1 className="text-5xl font-bold text-amber-900 mb-6">Sacred Dosha Assessment</h1>
          <p className="text-2xl text-amber-800 leading-relaxed font-medium">Discover your unique Ayurvedic constitution through ancient wisdom</p>
        </div>
      </div>

      <div className="relative px-8 space-y-10 max-w-5xl mx-auto">
        {/* Assessment Info */}
        <div className="bg-gradient-to-br from-white via-amber-50 to-orange-50 rounded-3xl p-12 shadow-2xl border-4 border-amber-200/50">
          <div className="text-center mb-12">
            <TreePine className="w-16 h-16 mx-auto mb-6 text-amber-700" />
            <h2 className="text-3xl font-bold text-amber-900 mb-6">About This Sacred Assessment</h2>
            <p className="text-amber-800 leading-relaxed text-lg font-medium">
              Our comprehensive dosha assessment will guide you through understanding your unique Ayurvedic constitution through carefully crafted questions about your physical, mental, and emotional characteristics rooted in ancient wisdom.
            </p>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-8 bg-gradient-to-br from-amber-100 to-orange-100 rounded-3xl shadow-lg border-2 border-amber-200/50">
              <BookOpen className="w-12 h-12 mx-auto mb-6 text-amber-700" />
              <h3 className="text-xl font-bold text-amber-900 mb-3">10 Sacred Questions</h3>
              <p className="text-amber-800 font-medium">Comprehensive assessment covering all aspects of your being</p>
            </div>
            
            <div className="text-center p-8 bg-gradient-to-br from-orange-100 to-red-100 rounded-3xl shadow-lg border-2 border-orange-200/50">
              <Clock className="w-12 h-12 mx-auto mb-6 text-orange-700" />
              <h3 className="text-xl font-bold text-orange-900 mb-3">5 Sacred Minutes</h3>
              <p className="text-orange-800 font-medium">Quick and mindful journey to self-discovery</p>
            </div>
            
            <div className="text-center p-8 bg-gradient-to-br from-red-100 to-rose-100 rounded-3xl shadow-lg border-2 border-red-200/50">
              <Target className="w-12 h-12 mx-auto mb-6 text-red-700" />
              <h3 className="text-xl font-bold text-red-900 mb-3">Personalized Wisdom</h3>
              <p className="text-red-800 font-medium">Tailored recommendations for your unique constitution</p>
            </div>
          </div>

          {/* Start Button */}
          <div className="text-center">
            <button
              onClick={onStartQuiz}
              className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-16 py-6 rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 border-2 border-amber-500"
            >
              <div className="flex items-center">
                <Play className="w-6 h-6 mr-4" />
                {userProfile.completedQuestionnaire ? 'Retake Sacred Assessment' : 'Begin Sacred Assessment'}
              </div>
            </button>
          </div>
        </div>

        {/* Previous Results */}
        {userProfile.completedQuestionnaire && (
          <div className="bg-gradient-to-br from-white to-emerald-50 rounded-3xl p-10 shadow-xl border-4 border-emerald-200/50">
            <h3 className="text-2xl font-bold text-emerald-900 mb-6 flex items-center">
              <CheckCircle className="w-8 h-8 mr-4 text-emerald-600" />
              Your Previous Sacred Results
            </h3>
            <div className="bg-gradient-to-r from-emerald-100 to-green-100 rounded-2xl p-8 border-2 border-emerald-200/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-emerald-900 text-xl">Dominant Dosha: {userProfile.dominantDosha?.toUpperCase()}</p>
                  <p className="text-emerald-800 font-medium">
                    Last sacred journey: {userProfile.lastAssessmentDate ? new Date(userProfile.lastAssessmentDate).toLocaleDateString() : 'Recently'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-bold text-emerald-900">{userProfile.assessmentsCompleted}</p>
                  <p className="text-emerald-800 font-semibold">Sacred Journeys</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* What to Expect */}
        <div className="bg-gradient-to-br from-white to-rose-50 rounded-3xl p-10 shadow-xl border-4 border-rose-200/50">
          <h3 className="text-2xl font-bold text-rose-900 mb-8">What to Expect on Your Sacred Journey</h3>
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-100 to-pink-100 rounded-full flex items-center justify-center mr-6 mt-2 flex-shrink-0 shadow-lg border-2 border-rose-200/50">
                <span className="text-rose-700 font-bold text-lg">1</span>
              </div>
              <div>
                <h4 className="font-bold text-rose-900 text-xl mb-2">Answer Sacred Questions</h4>
                <p className="text-rose-800 font-medium text-lg">Respond mindfully to questions about your physical characteristics, preferences, and natural tendencies</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mr-6 mt-2 flex-shrink-0 shadow-lg border-2 border-amber-200/50">
                <span className="text-amber-700 font-bold text-lg">2</span>
              </div>
              <div>
                <h4 className="font-bold text-amber-900 text-xl mb-2">Discover Your Sacred Results</h4>
                <p className="text-amber-800 font-medium text-lg">Uncover your dominant dosha and understand your unique Ayurvedic constitution</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-green-100 rounded-full flex items-center justify-center mr-6 mt-2 flex-shrink-0 shadow-lg border-2 border-emerald-200/50">
                <span className="text-emerald-700 font-bold text-lg">3</span>
              </div>
              <div>
                <h4 className="font-bold text-emerald-900 text-xl mb-2">Receive Sacred Wisdom</h4>
                <p className="text-emerald-800 font-medium text-lg">Get personalized lifestyle and wellness recommendations based on your unique dosha</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}