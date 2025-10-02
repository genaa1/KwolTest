"use client";
import { useState, useEffect } from "react";
import Button from "../UI/Button";

interface UserData {
  username: string;
  password: string;
  timestamp: string;
}

interface UsersRegistry {
  [email: string]: UserData;
}

export default function UserManagement() {
  const [users, setUsers] = useState<UsersRegistry>({});
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    const savedData = localStorage.getItem('userRegistrations');
    if (savedData) {
      setUsers(JSON.parse(savedData));
    }
  };

  const deleteUser = (email: string) => {
    const updatedUsers = { ...users };
    delete updatedUsers[email];
    localStorage.setItem('userRegistrations', JSON.stringify(updatedUsers));
    setUsers(updatedUsers);
    setSelectedUser(null);
  };

  const clearAllUsers = () => {
    if (confirm("Вы уверены что хотите удалить всех пользователей?")) {
      localStorage.removeItem('userRegistrations');
      setUsers({});
      setSelectedUser(null);
    }
  };

  if (Object.keys(users).length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Управление пользователями</h2>
        <div className="text-center text-gray-500 py-8">
          Нет зарегистрированных пользователей
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Управление пользователями ({Object.keys(users).length})
      </h2>
      
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">
          Всего пользователей: <strong>{Object.keys(users).length}</strong>
        </p>
        <Button 
          variant="secondary" 
          onClick={clearAllUsers}
        >
          Удалить всех
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {Object.entries(users).map(([email, userData]) => (
          <div
            key={email}
            className={`p-4 border rounded-lg cursor-pointer transition-all ${
              selectedUser === email 
                ? 'border-[#2662F3] bg-blue-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setSelectedUser(email)}
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 truncate">{email}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Логин: <strong>{userData.username}</strong>
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Зарегистрирован: {new Date(userData.timestamp).toLocaleString()}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm(`Удалить пользователя ${email}?`)) {
                    deleteUser(email);
                  }
                }}
                className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded"
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedUser && (
        <div className="border-t pt-4 mt-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-semibold">Выбран: {selectedUser}</h3>
              <p className="text-sm text-gray-600">
                Логин: <strong>{users[selectedUser].username}</strong>
              </p>
            </div>
            <Button
              variant="secondary"
              onClick={() => {
                if (confirm(`Удалить пользователя ${selectedUser}?`)) {
                  deleteUser(selectedUser);
                }
              }}
            >
              Удалить выбранного
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}