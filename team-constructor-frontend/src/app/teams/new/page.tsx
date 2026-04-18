"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { teamsApi } from "@/lib/api/teams";
import { toast } from "sonner";

export default function NewTeamPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const team = await teamsApi.createTeam({ name, description });
      toast.success("Команда создана");
      router.push(`/teams/${team.id}`);
    } catch (error) {
      toast.error("Ошибка создания команды");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button onClick={() => router.back()} className="text-gray-600">
            ← Назад
          </button>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Создать новую команду</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-8 shadow-sm border space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Название команды *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Frontend Team"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Описание
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Команда разработчиков фронтенда..."
            />
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 px-6 py-3 rounded-lg border border-gray-300 font-semibold text-gray-700"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 rounded-lg font-semibold text-white"
              style={{backgroundColor: "#ff3391"}}
            >
              {loading ? "Создание..." : "Создать команду"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
