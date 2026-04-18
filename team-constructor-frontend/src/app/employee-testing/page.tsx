"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { employeeApi } from "@/lib/api/employee";
import { toast } from "sonner";

type Step = "disc" | "belbin" | "motivation" | "generation" | "complete";

export default function EmployeeTestingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>("disc");
  const [user, setUser] = useState<any>(null);
  const [profileData, setProfileData] = useState<any>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    const userData = localStorage.getItem("user");
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);

      if (parsedUser.role !== "EMPLOYEE") {
        router.push("/dashboard");
        return;
      }
    }

    loadProfile();
  }, [router]);

  const loadProfile = async () => {
    try {
      const profile = await employeeApi.getMyProfile();
      if (profile.id) {
        setProfileData(profile);
      }
    } catch (error) {
      console.error("Error loading profile:", error);
    }
  };

  const handleSaveAndNext = async (data: any) => {
    setSaving(true);
    try {
      const updatedData = { ...profileData, ...data };
      await employeeApi.updateMyProfile(updatedData);
      setProfileData(updatedData);
      toast.success("Данные сохранены");

      // Переход к следующему шагу
      if (currentStep === "disc") setCurrentStep("belbin");
      else if (currentStep === "belbin") setCurrentStep("motivation");
      else if (currentStep === "motivation") setCurrentStep("generation");
      else if (currentStep === "generation") setCurrentStep("complete");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Ошибка сохранения");
    } finally {
      setSaving(false);
    }
  };

  const handleFinish = () => {
    router.push("/employee-dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold" style={{color: "#ff3391"}}>
            Психометрическое тестирование
          </h1>
          <button
            onClick={() => router.push("/employee-dashboard")}
            className="px-4 py-2 text-sm rounded-lg border"
          >
            ← Вернуться
          </button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {["DISC", "Belbin", "Мотивация", "Поколение"].map((label, i) => (
              <span key={i} className={`text-sm font-semibold ${
                i <= ["disc", "belbin", "motivation", "generation"].indexOf(currentStep)
                  ? "text-pink-600"
                  : "text-gray-400"
              }`}>
                {label}
              </span>
            ))}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="h-2 rounded-full transition-all"
              style={{
                width: `${(["disc", "belbin", "motivation", "generation", "complete"].indexOf(currentStep) + 1) * 20}%`,
                backgroundColor: "#ff3391"
              }}
            />
          </div>
        </div>

        {currentStep === "disc" && <DISCStep onNext={handleSaveAndNext} initialData={profileData} saving={saving} />}
        {currentStep === "belbin" && <BelbinStep onNext={handleSaveAndNext} initialData={profileData} saving={saving} />}
        {currentStep === "motivation" && <MotivationStep onNext={handleSaveAndNext} initialData={profileData} saving={saving} />}
        {currentStep === "generation" && <GenerationStep onNext={handleSaveAndNext} initialData={profileData} saving={saving} />}
        {currentStep === "complete" && <CompleteStep onFinish={handleFinish} />}
      </div>
    </div>
  );
}

function DISCStep({ onNext, initialData, saving }: any) {
  const [values, setValues] = useState({
    discDominance: initialData.discDominance || 50,
    discInfluence: initialData.discInfluence || 50,
    discSteadiness: initialData.discSteadiness || 50,
    discConscientiousness: initialData.discConscientiousness || 50,
  });

  return (
    <div className="bg-white rounded-xl p-8 shadow-sm border">
      <h2 className="text-2xl font-bold mb-2">DISC Профиль</h2>
      <p className="text-gray-600 mb-6">
        Оцените свои качества по шкале от 0 до 100
      </p>

      <div className="space-y-6">
        <div>
          <label className="block font-semibold mb-2">
            Dominance (Доминирование) - {values.discDominance}
          </label>
          <p className="text-sm text-gray-600 mb-2">Решительность, напористость, ориентация на результат</p>
          <input
            type="range"
            min="0"
            max="100"
            value={values.discDominance}
            onChange={(e) => setValues({...values, discDominance: parseInt(e.target.value)})}
            className="w-full"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Influence (Влияние) - {values.discInfluence}
          </label>
          <p className="text-sm text-gray-600 mb-2">Общительность, энтузиазм, убеждение</p>
          <input
            type="range"
            min="0"
            max="100"
            value={values.discInfluence}
            onChange={(e) => setValues({...values, discInfluence: parseInt(e.target.value)})}
            className="w-full"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Steadiness (Стабильность) - {values.discSteadiness}
          </label>
          <p className="text-sm text-gray-600 mb-2">Терпение, постоянство, командная работа</p>
          <input
            type="range"
            min="0"
            max="100"
            value={values.discSteadiness}
            onChange={(e) => setValues({...values, discSteadiness: parseInt(e.target.value)})}
            className="w-full"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Conscientiousness (Добросовестность) - {values.discConscientiousness}
          </label>
          <p className="text-sm text-gray-600 mb-2">Точность, системность, качество</p>
          <input
            type="range"
            min="0"
            max="100"
            value={values.discConscientiousness}
            onChange={(e) => setValues({...values, discConscientiousness: parseInt(e.target.value)})}
            className="w-full"
          />
        </div>
      </div>

      <button
        onClick={() => onNext(values)}
        disabled={saving}
        className="mt-8 w-full px-6 py-3 rounded-lg font-semibold text-white disabled:opacity-50"
        style={{backgroundColor: "#ff3391"}}
      >
        {saving ? "Сохранение..." : "Далее →"}
      </button>
    </div>
  );
}

function BelbinStep({ onNext, initialData, saving }: any) {
  const [role, setRole] = useState(initialData.primaryBelbinRole || "");

  const roles = [
    { value: "SHAPER", label: "Формирователь", description: "Динамичный, стимулирует команду" },
    { value: "IMPLEMENTER", label: "Реализатор", description: "Практичный, превращает идеи в действия" },
    { value: "COMPLETER_FINISHER", label: "Доводчик", description: "Дотошный, доводит дела до конца" },
    { value: "COORDINATOR", label: "Координатор", description: "Зрелый, организует работу" },
    { value: "TEAMWORKER", label: "Командный игрок", description: "Дипломатичный, укрепляет команду" },
    { value: "RESOURCE_INVESTIGATOR", label: "Исследователь ресурсов", description: "Коммуникабельный, находит возможности" },
    { value: "PLANT", label: "Генератор идей", description: "Креативный, предлагает новые подходы" },
    { value: "MONITOR_EVALUATOR", label: "Аналитик", description: "Критичный, оценивает варианты" },
    { value: "SPECIALIST", label: "Специалист", description: "Эксперт в своей области" },
  ];

  return (
    <div className="bg-white rounded-xl p-8 shadow-sm border">
      <h2 className="text-2xl font-bold mb-2">Роль по Belbin</h2>
      <p className="text-gray-600 mb-6">
        Выберите роль, которая наиболее вам подходит
      </p>

      <div className="space-y-3">
        {roles.map((r) => (
          <label
            key={r.value}
            className={`block p-4 border-2 rounded-lg cursor-pointer transition-all ${
              role === r.value ? "border-pink-600 bg-pink-50" : "border-gray-200 hover:border-pink-300"
            }`}
          >
            <input
              type="radio"
              name="belbin"
              value={r.value}
              checked={role === r.value}
              onChange={(e) => setRole(e.target.value)}
              className="mr-3"
            />
            <span className="font-semibold">{r.label}</span>
            <p className="text-sm text-gray-600 ml-7">{r.description}</p>
          </label>
        ))}
      </div>

      <button
        onClick={() => onNext({ primaryBelbinRole: role })}
        disabled={!role || saving}
        className="mt-8 w-full px-6 py-3 rounded-lg font-semibold text-white disabled:opacity-50"
        style={{backgroundColor: "#ff3391"}}
      >
        {saving ? "Сохранение..." : "Далее →"}
      </button>
    </div>
  );
}

function MotivationStep({ onNext, initialData, saving }: any) {
  const [values, setValues] = useState({
    motivationType: initialData.motivationType || "",
    autonomyScore: initialData.autonomyScore || 50,
    achievementScore: initialData.achievementScore || 50,
    affiliationScore: initialData.affiliationScore || 50,
    recognitionScore: initialData.recognitionScore || 50,
  });

  const types = [
    { value: "HIGH_ACHIEVER", label: "Достижение целей" },
    { value: "COLLABORATOR", label: "Сотрудничество" },
    { value: "INNOVATOR", label: "Инновации" },
    { value: "STABILITY_SEEKER", label: "Стабильность" },
    { value: "GROWTH_ORIENTED", label: "Развитие" },
  ];

  return (
    <div className="bg-white rounded-xl p-8 shadow-sm border">
      <h2 className="text-2xl font-bold mb-2">Мотивация</h2>
      <p className="text-gray-600 mb-6">
        Что вас мотивирует больше всего?
      </p>

      <div className="mb-6">
        <label className="block font-semibold mb-3">Тип мотивации</label>
        <div className="space-y-2">
          {types.map((t) => (
            <label key={t.value} className="flex items-center p-3 border rounded-lg cursor-pointer">
              <input
                type="radio"
                name="motivationType"
                value={t.value}
                checked={values.motivationType === t.value}
                onChange={(e) => setValues({...values, motivationType: e.target.value})}
                className="mr-3"
              />
              {t.label}
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block font-semibold mb-2">Автономия - {values.autonomyScore}</label>
          <input
            type="range"
            min="0"
            max="100"
            value={values.autonomyScore}
            onChange={(e) => setValues({...values, autonomyScore: parseInt(e.target.value)})}
            className="w-full"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">Достижения - {values.achievementScore}</label>
          <input
            type="range"
            min="0"
            max="100"
            value={values.achievementScore}
            onChange={(e) => setValues({...values, achievementScore: parseInt(e.target.value)})}
            className="w-full"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">Принадлежность - {values.affiliationScore}</label>
          <input
            type="range"
            min="0"
            max="100"
            value={values.affiliationScore}
            onChange={(e) => setValues({...values, affiliationScore: parseInt(e.target.value)})}
            className="w-full"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">Признание - {values.recognitionScore}</label>
          <input
            type="range"
            min="0"
            max="100"
            value={values.recognitionScore}
            onChange={(e) => setValues({...values, recognitionScore: parseInt(e.target.value)})}
            className="w-full"
          />
        </div>
      </div>

      <button
        onClick={() => onNext(values)}
        disabled={!values.motivationType || saving}
        className="mt-8 w-full px-6 py-3 rounded-lg font-semibold text-white disabled:opacity-50"
        style={{backgroundColor: "#ff3391"}}
      >
        {saving ? "Сохранение..." : "Далее →"}
      </button>
    </div>
  );
}

function GenerationStep({ onNext, initialData, saving }: any) {
  const [values, setValues] = useState({
    generation: initialData.generation || "",
    birthYear: initialData.birthYear || new Date().getFullYear() - 30,
  });

  const generations = [
    { value: "GEN_Z", label: "Поколение Z (1997-2012)", years: "1997-2012" },
    { value: "MILLENNIAL", label: "Миллениалы (1981-1996)", years: "1981-1996" },
    { value: "GEN_X", label: "Поколение X (1965-1980)", years: "1965-1980" },
    { value: "BOOMER", label: "Бумеры (1946-1964)", years: "1946-1964" },
  ];

  return (
    <div className="bg-white rounded-xl p-8 shadow-sm border">
      <h2 className="text-2xl font-bold mb-2">Поколение</h2>
      <p className="text-gray-600 mb-6">
        Укажите ваше поколение и год рождения
      </p>

      <div className="mb-6">
        <label className="block font-semibold mb-3">Поколение</label>
        <div className="space-y-2">
          {generations.map((g) => (
            <label key={g.value} className="flex items-center p-3 border rounded-lg cursor-pointer">
              <input
                type="radio"
                name="generation"
                value={g.value}
                checked={values.generation === g.value}
                onChange={(e) => setValues({...values, generation: e.target.value})}
                className="mr-3"
              />
              <div>
                <div className="font-semibold">{g.label}</div>
                <div className="text-sm text-gray-600">{g.years}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block font-semibold mb-2">Год рождения</label>
        <input
          type="number"
          min="1946"
          max={new Date().getFullYear()}
          value={values.birthYear}
          onChange={(e) => setValues({...values, birthYear: parseInt(e.target.value)})}
          className="w-full px-4 py-2 border rounded-lg"
        />
      </div>

      <button
        onClick={() => onNext(values)}
        disabled={!values.generation || !values.birthYear || saving}
        className="mt-8 w-full px-6 py-3 rounded-lg font-semibold text-white disabled:opacity-50"
        style={{backgroundColor: "#ff3391"}}
      >
        {saving ? "Сохранение..." : "Завершить →"}
      </button>
    </div>
  );
}

function CompleteStep({ onFinish }: any) {
  return (
    <div className="bg-white rounded-xl p-8 shadow-sm border text-center">
      <div className="text-6xl mb-4">🎉</div>
      <h2 className="text-3xl font-bold mb-2">Тестирование завершено!</h2>
      <p className="text-gray-600 mb-8">
        Спасибо! Ваши результаты сохранены. Теперь руководитель может добавить вас в команду.
      </p>
      <button
        onClick={onFinish}
        className="px-8 py-3 rounded-lg font-semibold text-white"
        style={{backgroundColor: "#ff3391"}}
      >
        Вернуться на главную
      </button>
    </div>
  );
}
