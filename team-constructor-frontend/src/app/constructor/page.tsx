"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { profilesApi } from "@/lib/api/profiles";
import { BelbinRole, DISCType, Generation, MotivationType } from "@/types";
import { toast } from "sonner";

export default function ConstructorPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    primaryBelbinRole: "" as BelbinRole,
    discDominance: 50,
    discInfluence: 50,
    discSteadiness: 50,
    discConscientiousness: 50,
    discPrimaryType: "" as DISCType,
    motivationType: "" as MotivationType,
    autonomyScore: 50,
    achievementScore: 50,
    affiliationScore: 50,
    recognitionScore: 50,
    generation: "" as Generation,
    birthYear: 1990,
  });

  const handleSubmit = async () => {
    try {
      await profilesApi.createProfile(formData);
      toast.success("Профиль создан");
      router.push("/dashboard");
    } catch (error) {
      toast.error("Ошибка создания профиля");
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Шаг 1: Основная информация</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Название профиля
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                placeholder="Senior Backend Developer"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Belbin роль
              </label>
              <select
                value={formData.primaryBelbinRole}
                onChange={(e) => setFormData({...formData, primaryBelbinRole: e.target.value as BelbinRole})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              >
                <option value="">Выберите роль</option>
                {Object.values(BelbinRole).map((role) => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Шаг 2: DISC профиль</h2>
            {['discDominance', 'discInfluence', 'discSteadiness', 'discConscientiousness'].map((key) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {key.replace('disc', '')} ({(formData as any)[key]})
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={(formData as any)[key]}
                  onChange={(e) => setFormData({...formData, [key]: parseInt(e.target.value)})}
                  className="w-full"
                />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                DISC тип
              </label>
              <select
                value={formData.discPrimaryType}
                onChange={(e) => setFormData({...formData, discPrimaryType: e.target.value as DISCType})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              >
                <option value="">Выберите тип</option>
                {Object.values(DISCType).map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Шаг 3: Мотивация</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Тип мотивации
              </label>
              <select
                value={formData.motivationType}
                onChange={(e) => setFormData({...formData, motivationType: e.target.value as MotivationType})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              >
                <option value="">Выберите тип</option>
                {Object.values(MotivationType).map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            {['autonomyScore', 'achievementScore', 'affiliationScore', 'recognitionScore'].map((key) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {key.replace('Score', '')} ({(formData as any)[key]})
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={(formData as any)[key]}
                  onChange={(e) => setFormData({...formData, [key]: parseInt(e.target.value)})}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Шаг 4: Поколение</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Поколение
              </label>
              <select
                value={formData.generation}
                onChange={(e) => setFormData({...formData, generation: e.target.value as Generation})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              >
                <option value="">Выберите поколение</option>
                {Object.values(Generation).map((gen) => (
                  <option key={gen} value={gen}>{gen}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Год рождения
              </label>
              <input
                type="number"
                value={formData.birthYear}
                onChange={(e) => setFormData({...formData, birthYear: parseInt(e.target.value)})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Шаг 5: Обзор</h2>
            <div className="bg-gray-50 rounded-lg p-6 space-y-2">
              <p><strong>Название:</strong> {formData.name}</p>
              <p><strong>Belbin роль:</strong> {formData.primaryBelbinRole}</p>
              <p><strong>DISC тип:</strong> {formData.discPrimaryType}</p>
              <p><strong>Мотивация:</strong> {formData.motivationType}</p>
              <p><strong>Поколение:</strong> {formData.generation}</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button onClick={() => router.push("/dashboard")} className="text-gray-600">
            ← Назад
          </button>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex justify-between mb-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <div
                key={s}
                className={`w-full h-2 rounded ${
                  s <= step ? 'bg-primary' : 'bg-gray-300'
                }`}
                style={{backgroundColor: s <= step ? '#ff3391' : undefined}}
              />
            ))}
          </div>
          <p className="text-sm text-gray-600">Шаг {step} из 5</p>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-sm border">
          {renderStep()}

          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="flex-1 px-6 py-3 rounded-lg border border-gray-300 font-semibold"
              >
                Назад
              </button>
            )}
            {step < 5 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="flex-1 px-6 py-3 rounded-lg font-semibold text-white"
                style={{backgroundColor: '#ff3391'}}
              >
                Далее
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex-1 px-6 py-3 rounded-lg font-semibold text-white"
                style={{backgroundColor: '#ff3391'}}
              >
                Сохранить профиль
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
