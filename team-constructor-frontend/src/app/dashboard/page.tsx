"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { teamsApi } from "@/lib/api/teams";
import { Team } from "@/types";
import { toast } from "sonner";

export default function DashboardPage() {
  const router = useRouter();
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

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

      // Перенаправление сотрудников на их dashboard
      if (parsedUser.role === "EMPLOYEE") {
        router.push("/employee-dashboard");
        return;
      }
    }

    loadTeams();
  }, [router]);

  const loadTeams = async () => {
    try {
      const data = await teamsApi.getMyTeams();
      setTeams(data);
    } catch (error) {
      toast.error("Ошибка загрузки команд");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  const handleCreateTeam = () => {
    router.push("/teams/new");
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Загрузка...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold" style={{color: "#ff3391"}}>
            Team Constructor
          </h1>
          <div className="flex gap-4 items-center">
            <span className="text-gray-700">
              {user?.firstName} {user?.lastName}
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm rounded-lg"
              style={{color: "#ff3391"}}
            >
              Выйти
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Добро пожаловать, {user?.firstName}! 👋
            </h2>
            <p className="text-gray-600 mt-2">
              Управляйте командами и получайте рекомендации
            </p>
          </div>
          <button
            onClick={handleCreateTeam}
            className="px-6 py-3 rounded-lg font-semibold text-white"
            style={{backgroundColor: "#ff3391"}}
          >
            + Создать команду
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="text-4xl font-bold" style={{color: "#ff3391"}}>
              {teams.length}
            </div>
            <div className="text-gray-600 mt-2">Команд</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="text-4xl font-bold" style={{color: "#07beff"}}>
              {teams.reduce((acc, t) => acc + (t.memberCount || 0), 0)}
            </div>
            <div className="text-gray-600 mt-2">Участников</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="text-4xl font-bold" style={{color: "#ff3391"}}>
              {Math.round(teams.reduce((acc, t) => acc + (t.balanceScore || 0), 0) / (teams.length || 1))}
            </div>
            <div className="text-gray-600 mt-2">Средний баланс</div>
          </div>
        </div>

        <div className="mb-4 flex gap-4">
          <button
            onClick={() => router.push("/teams")}
            className="px-4 py-2 rounded-lg font-semibold"
            style={{backgroundColor: "#ff3391", color: "white"}}
          >
            Команды
          </button>
          <button
            onClick={() => router.push("/constructor")}
            className="px-4 py-2 rounded-lg font-semibold"
            style={{backgroundColor: "#07beff", color: "white"}}
          >
            Конструктор профилей
          </button>
        </div>

        <h3 className="text-2xl font-bold mb-4">Ваши команды</h3>
        {teams.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border">
            <p className="text-gray-600">У вас пока нет команд</p>
            <button
              onClick={handleCreateTeam}
              className="mt-4 px-6 py-3 rounded-lg font-semibold text-white"
              style={{backgroundColor: "#ff3391"}}
            >
              Создать первую команду
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6">
            {teams.map((team) => (
              <div
                key={team.id}
                onClick={() => router.push(`/teams/${team.id}`)}
                className="bg-white rounded-xl p-6 shadow-sm border cursor-pointer hover:shadow-md transition-shadow"
              >
                <h4 className="text-xl font-bold mb-2">{team.name}</h4>
                <p className="text-gray-600 text-sm mb-4">{team.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">
                    👥 {team.memberCount} участников
                  </span>
                  <span className="text-sm font-semibold" style={{color: "#07beff"}}>
                    Баланс: {team.balanceScore || 0}/100
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
