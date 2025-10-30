import React, { useState } from 'react';
import { User, CreditCard as Edit3, Leaf, Wind, Flame, Calendar, Award, Target, TreePine } from 'lucide-react';
import { UserProfile } from '../types';
import { doshaInfo } from '../data/doshas';

interface ProfileProps {
  userProfile: UserProfile;
  onUpdateProfile: (profile: Partial<UserProfile>) => void;
  onStartQuiz: () => void;
}

const Profile: React.FC<ProfileProps> = ({ userProfile, onUpdateProfile, onStartQuiz }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: userProfile.name || '',
    age: userProfile.age || '',
    email: userProfile.email || ''
  });

  const handleSave = () => {
    onUpdateProfile({
      name: editForm.name,
      age: editForm.age ? parseInt(editForm.age.toString()) : undefined,
      email: editForm.email
    });
    setIsEditing(false);
  };

  const getDoshaIcon = (dosha: string) => {
    switch (dosha) {
      case 'vata': return <Wind className="w-6 h-6 text-sky-600" />;
      case 'pitta': return <Flame className="w-6 h-6 text-orange-600" />;
      case 'kapha': return <Leaf className="w-6 h-6 text-emerald-600" />;
      default: return <Leaf className="w-6 h-6 text-amber-600" />;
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 pb-32">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 right-16 w-28 h-28 bg-amber-200/30 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-32 left-16 w-36 h-36 bg-orange-200/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Header */}
      <div className="relative px-8 pt-20 pb-16">
        <div className="text-center max-w-5xl mx-auto">
          <div className="w-24 h-24 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl border-4 border-amber-200/50">
            <User className="w-12 h-12 text-amber-700" />
          </div>
          <h1 className="text-5xl font-bold text-amber-900 mb-6">Your Sacred Profile</h1>
          <p className="text-2xl text-amber-800 font-medium">Manage your Ayurvedic journey</p>
        </div>
      </div>
      
      <div className="relative px-8 space-y-10 max-w-5xl mx-auto">
        {/* Profile Info */}
        <div className="bg-gradient-to-br from-white via-amber-50 to-orange-50 rounded-3xl p-12 shadow-2xl border-4 border-amber-200/50">
          {isEditing ? (
            <div className="space-y-8">
              <h3 className="text-3xl font-bold text-amber-900 mb-8 flex items-center">
                <Edit3 size={28} className="mr-4 text-amber-600" />
                Edit Sacred Profile
              </h3>
              <div>
                <label className="block text-lg font-bold text-amber-900 mb-3">Sacred Name</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  className="w-full px-6 py-4 bg-white border-2 border-amber-200 rounded-2xl text-amber-900 font-semibold focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-300 shadow-lg"
                  placeholder="Enter your name"
                />
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="block text-lg font-bold text-amber-900 mb-3">Age</label>
                  <input
                    type="number"
                    value={editForm.age}
                    onChange={(e) => setEditForm({...editForm, age: e.target.value})}
                    className="w-full px-6 py-4 bg-white border-2 border-amber-200 rounded-2xl text-amber-900 font-semibold focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-300 shadow-lg"
                    placeholder="Age"
                  />
                </div>
                <div>
                  <label className="block text-lg font-bold text-amber-900 mb-3">Email</label>
                  <input
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                    className="w-full px-6 py-4 bg-white border-2 border-amber-200 rounded-2xl text-amber-900 font-semibold focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-300 shadow-lg"
                    placeholder="Email"
                  />
                </div>
              </div>
              <div className="flex space-x-6 pt-8">
                <button
                  onClick={handleSave}
                  className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex-1 bg-white text-amber-800 py-4 rounded-2xl font-bold text-lg hover:bg-amber-50 transition-all duration-300 shadow-lg border-2 border-amber-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mr-8 shadow-xl border-4 border-amber-200/50">
                    <User size={36} className="text-amber-700" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-amber-900">
                      {userProfile.name || 'Sacred Ayurveda Seeker'}
                    </h3>
                    <div className="flex items-center space-x-6 text-amber-800 mt-2">
                      {userProfile.age && <span className="flex items-center font-semibold"><Calendar className="w-5 h-5 mr-2" />{userProfile.age} years</span>}
                      {userProfile.email && <span className="font-medium">{userProfile.email}</span>}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-4 text-amber-600 hover:text-amber-800 transition-colors duration-300 bg-amber-100 rounded-2xl hover:bg-amber-200 shadow-lg border-2 border-amber-200/50"
                >
                  <Edit3 size={24} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Dosha Results */}
        {userProfile.dominantDosha && (
          <div className={`rounded-3xl p-12 border-4 shadow-2xl ${getDoshaBg(userProfile.dominantDosha)}`}>
            <div className="flex items-center mb-8">
              {getDoshaIcon(userProfile.dominantDosha)}
              <h3 className={`text-3xl font-bold ml-6 ${getDoshaColor(userProfile.dominantDosha)}`}>
                Your Sacred Dosha: {userProfile.dominantDosha.charAt(0).toUpperCase() + userProfile.dominantDosha.slice(1)}
              </h3>
            </div>
            <p className="text-gray-800 text-xl mb-8 leading-relaxed font-medium">
              {doshaInfo[userProfile.dominantDosha]?.description}
            </p>
            
            {/* Dosha Balance Chart */}
            {userProfile.doshaScores && (
              <div className="bg-white/80 rounded-2xl p-8 shadow-lg border-2 border-white/50">
                <h4 className="text-2xl font-bold text-gray-900 mb-6">Your Sacred Dosha Balance</h4>
                <div className="space-y-4">
                  {Object.entries(userProfile.doshaScores).map(([dosha, score]) => {
                    const total = Object.values(userProfile.doshaScores!).reduce((a, b) => a + b, 0);
                    const percentage = Math.round((score / total) * 100);
                    return (
                      <div key={dosha} className="flex items-center">
                        <div className="w-20 text-lg font-bold capitalize text-gray-800">{dosha}</div>
                        <div className="flex-1 bg-gray-300 rounded-full h-3 mx-4 shadow-inner">
                          <div 
                            className={`${getDoshaColor(dosha).replace('text-', 'bg-')} h-3 rounded-full transition-all duration-1000 ease-out shadow-lg`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <div className="w-16 text-lg font-bold text-gray-800">{percentage}%</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-white to-amber-50 rounded-3xl p-8 shadow-xl border-4 border-amber-200/50 text-center hover:shadow-2xl transition-all duration-300">
            <Award className="w-12 h-12 text-amber-600 mx-auto mb-6" />
            <div className="text-4xl font-bold text-amber-900 mb-3">{userProfile.assessmentsCompleted}</div>
            <div className="text-amber-800 font-bold text-lg">Sacred Assessments</div>
          </div>
          <div className="bg-gradient-to-br from-white to-orange-50 rounded-3xl p-8 shadow-xl border-4 border-orange-200/50 text-center hover:shadow-2xl transition-all duration-300">
            <Calendar className="w-12 h-12 text-orange-600 mx-auto mb-6" />
            <div className="text-4xl font-bold text-orange-900 mb-3">
              {userProfile.joinedDate ? Math.floor((Date.now() - new Date(userProfile.joinedDate).getTime()) / (1000 * 60 * 60 * 24)) : 0}
            </div>
            <div className="text-orange-800 font-bold text-lg">Days of Wisdom</div>
          </div>
        </div>

        {/* Assessment Action */}
        <div className="bg-gradient-to-br from-white to-rose-50 rounded-3xl p-12 shadow-2xl border-4 border-rose-200/50">
          <div className="text-center">
            <Target size={48} className="mx-auto mb-8 text-rose-600" />
            <h3 className="text-3xl font-bold text-rose-900 mb-6">Sacred Dosha Assessment</h3>
            <p className="text-rose-800 text-xl mb-10 leading-relaxed font-medium">
              {userProfile.completedQuestionnaire 
                ? 'Ready to reassess your sacred dosha? Your constitution may evolve over time.'
                : 'Discover your unique Ayurvedic constitution through our comprehensive sacred assessment.'
              }
            </p>
            <button
              onClick={onStartQuiz}
              className="bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white px-12 py-5 rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 border-2 border-rose-500"
            >
              {userProfile.completedQuestionnaire ? 'Retake Sacred Assessment' : 'Take Sacred Assessment'}
            </button>
          </div>
        </div>

        {/* Dosha Characteristics */}
        {userProfile.dominantDosha && doshaInfo[userProfile.dominantDosha] && (
          <div className="bg-gradient-to-br from-white to-emerald-50 rounded-3xl p-12 shadow-2xl border-4 border-emerald-200/50">
            <h3 className="text-3xl font-bold text-emerald-900 mb-10 flex items-center">
              {getDoshaIcon(userProfile.dominantDosha)}
              <span className="ml-4">Your Sacred {userProfile.dominantDosha.charAt(0).toUpperCase() + userProfile.dominantDosha.slice(1)} Characteristics</span>
            </h3>
            
            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <h4 className="text-2xl font-bold text-emerald-900 mb-6">Sacred Traits</h4>
                <ul className="space-y-3">
                  {doshaInfo[userProfile.dominantDosha].characteristics.map((trait, index) => (
                    <li key={index} className="flex items-center text-emerald-800 font-semibold text-lg">
                      <div className="w-3 h-3 bg-emerald-600 rounded-full mr-4"></div>
                      <span>{trait}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="text-2xl font-bold text-emerald-900 mb-6">Sacred Recommendations</h4>
                <ul className="space-y-3">
                  {doshaInfo[userProfile.dominantDosha].recommendations.map((rec, index) => (
                    <li key={index} className="flex items-center text-emerald-800 font-semibold text-lg">
                      <div className="w-3 h-3 bg-green-600 rounded-full mr-4"></div>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;