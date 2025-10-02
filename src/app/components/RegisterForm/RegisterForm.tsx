"use client";
import { useState } from "react";
import Input from "../UI/Input";
import Button from "../UI/Button";

interface RegisterFormProps {
  onComplete: () => void;
}

type FormStep = "email" | "credentials";

export default function RegisterForm({ onComplete }: RegisterFormProps) {
  const [currentStep, setCurrentStep] = useState<FormStep>("email");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: "",
    isChecked: false,
  });

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.isChecked) {
      alert("Пожалуйста, согласитесь с условиями");
      return;
    }
    if (!formData.email) {
      alert("Пожалуйста, введите email");
      return;
    }
    setCurrentStep("credentials");
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.username || !formData.password) {
      alert("Пожалуйста, заполните все поля");
      return;
    }

    if (formData.password.length < 6) {
      alert("Пароль должен быть не менее 6 символов");
      return;
    }

    // Сохраняем в localStorage
    const userData = {
      username: formData.username,
      password: formData.password,
      timestamp: new Date().toISOString(),
    };

    const existingData = localStorage.getItem("userRegistrations");
    const registrations = existingData ? JSON.parse(existingData) : {};
    registrations[formData.email] = userData;
    localStorage.setItem("userRegistrations", JSON.stringify(registrations));

    // Сбрасываем и завершаем
    setFormData({ email: "", password: "", username: "", isChecked: false });
    setCurrentStep("email");
    onComplete();
  };

  const handleBackToEmail = () => {
    setCurrentStep("email");
  };

  return (
    <form
      onSubmit={currentStep === "email" ? handleEmailSubmit : handleFinalSubmit}
      className="flex flex-col max-w-md mx-auto p-6 bg-white rounded-lg shadow-md"
    >
      <h2 className="text-2xl font-bold mb-6 text-center">
        {currentStep === "email" ? "Регистрация" : "Завершите регистрацию"}
      </h2>

      {currentStep === "email" && (
        <>
          <Input
            type="email"
            label="Email"
            value={formData.email}
            onChange={(value) => setFormData({ ...formData, email: value })}
            required={true}
            placeholder="your@email.com"
          />

          <div className="flex flex-row gap-2 mb-4">
            <input
              checked={formData.isChecked}
              onChange={(e) =>
                setFormData({ ...formData, isChecked: e.target.checked })
              }
              type="checkbox"
            />
            <p className="text-sm">
              Я подтверждаю согласие с
              <span className="text-[#2662F3]">
                {" "}
                политикой конфиденциальности
              </span>
            </p>
          </div>
        </>
      )}

      {currentStep === "credentials" && (
        <>
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">Email: {formData.email}</p>
            <button
              type="button"
              onClick={handleBackToEmail}
              className="text-sm text-[#2662F3] hover:underline"
            >
              Изменить email
            </button>
          </div>

          <Input
            type="text"
            label="Логин"
            value={formData.username}
            onChange={(value) => setFormData({ ...formData, username: value })}
            required={true}
            placeholder="Придумайте логин"
          />

          <Input
            type="password"
            label="Пароль"
            value={formData.password}
            onChange={(value) => setFormData({ ...formData, password: value })}
            required={true}
            placeholder="Не менее 6 символов"
          />
        </>
      )}

      <section className="flex flex-col gap-4 justify-center items-center">
        <Button>
          {currentStep === "email" ? "Продолжить" : "Зарегистрироваться"}
        </Button>

        {currentStep === "credentials" && (
          <Button variant="secondary" onClick={handleBackToEmail}>
            Назад
          </Button>
        )}

        {currentStep === "email" && <Button>Войти</Button>}

        <div className="flex justify-center text-center">
          <p className="text-sm">
            Возник вопрос или что-то сломалось?
            <span className="text-[#2662F3]">
              {" "}
              Вступай в чат и задавай вопрос
            </span>
          </p>
        </div>
      </section>
    </form>
  );
}
