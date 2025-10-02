
import React from 'react';
import { PROFILE_OPTIONS } from '../constants';
import { ProfileType } from '../types';

interface ProfileSelectorProps {
  onSelect: (profile: ProfileType) => void;
}

export const ProfileSelector: React.FC<ProfileSelectorProps> = ({ onSelect }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
      <div className="max-w-md w-full bg-gray-800 p-8 rounded-lg shadow-2xl border border-gray-700">
        <h1 className="text-3xl font-bold text-center text-white mb-2">Análise de Perfil do Instagram</h1>
        <p className="text-center text-gray-400 mb-8">Selecione o tipo de perfil que deseja analisar para começar.</p>
        <div className="space-y-4">
          {PROFILE_OPTIONS.map((option) => (
            <button
              key={option.value}
              onClick={() => onSelect(option.value as ProfileType)}
              className="w-full text-left bg-gray-700 hover:bg-indigo-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105"
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
