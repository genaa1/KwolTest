"use client";
import { useState } from "react";
import RegisterForm from "./components/RegisterForm/RegisterForm";
import UserManagement from "./components/UserManagement/UserManagement ";
import Header from "./components/Header/Header";
type AppView = 'register' | 'users' | 'register-complete';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('register');

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Навигация */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg shadow-sm p-1 flex">
            <button
              onClick={() => setCurrentView('register')}
              className={`px-6 py-2 rounded-md transition-all ${
                currentView === 'register' || currentView === 'register-complete'
                  ? 'bg-[#2662F3] text-white' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Регистрация
            </button>
            <button
              onClick={() => setCurrentView('users')}
              className={`px-6 py-2 rounded-md transition-all ${
                currentView === 'users' 
                  ? 'bg-[#2662F3] text-white' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Управление пользователями
            </button>
          </div>
        </div>

        {/* SPA Контент */}
        {currentView === 'register' && (
          <RegisterForm onComplete={() => setCurrentView('register-complete')} />
        )}

        {currentView === 'register-complete' && (
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <h2 className="text-2xl font-bold mb-4 text-green-600">✅ Регистрация завершена!</h2>
              <p className="mb-6 text-gray-600">Пользователь успешно зарегистрирован в системе.</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setCurrentView('register')}
                  className="flex-1 bg-[#2662F3] text-white py-2 px-4 rounded-lg hover:bg-[#1e50c7] transition"
                >
                  Зарегистрировать нового
                </button>
                <button
                  onClick={() => setCurrentView('users')}
                  className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition"
                >
                  Посмотреть всех
                </button>
              </div>
            </div>
          </div>
        )}

        {currentView === 'users' && <UserManagement />}
        
      </div>
    </div>
  );
}