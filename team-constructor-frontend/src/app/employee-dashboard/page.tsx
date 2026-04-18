"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { employeeApi, TestingStatus } from "@/lib/api/employee";
import { toast } from "sonner";

export default function EmployeeDashboardPage() {
  const router = useRouter();
  const [testingStatus, setTestingStatus] = useState<TestingStatus | null>(null);
  const [myTeam, setMyTeam] = useState<any>(null);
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

      // Проверка роли
      if (parsedUser.role !== "EMPLOYEE") {
        router.push("/dashboard");
        return;
      }
    }

    loadData();
  }, [router]);

  const loadData = async () => {
    try {
      const [status, team] = await Promise.allSettled([
        employeeApi.getTestingStatus(),
        employeeApi.getMyTeam(),
      ]);

      if (status.status === "fulfilled") {
        setTestingStatus(status.value);
      }

      if (team.status === "fulfilled") {
        setMyTeam(team.value);
      }
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  const handleStartTesting = () => {
    router.push("/employee-testing");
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
            <span className="text-sm px-3 py-1 rounded-full bg-blue-100 text-blue-800">
              Сотрудник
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
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Добро пожаловать, {user?.firstName}! 👋
          </h2>
          <p className="text-gray-600 mt-2">
            Пройдите тестирование и узнайте свою роль в команде
          </p>
        </div>

        {/* Статус тестирования */}
        <div className="bg-white rounded-xl p-6 shadow-sm border mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold">Психометрическое тестирование</h3>
            {testingStatus?.completed ? (
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                ✓ Завершено
              </span>
            ) : (
              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
                В процессе
              </span>
            )}
          </div>

          <p className="text-gray-600 mb-4">{testingStatus?.message}</p>

          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Прогресс</span>
              <span className="font-semibold">{testingStatus?.progress || 0}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="h-3 rounded-full transition-all"
                style={{
                  width: `${testingStatus?.progress || 0}%`,
                  backgroundColor: "#ff3391"
                }}
              />
            </div>
          </div>

          {testingStatus && !testingStatus.completed && (
            <button
              onClick={handleStartTesting}
              className="px-6 py-3 rounded-lg font-semibold text-white"
              style={{backgroundColor: "#ff3391"}}
            >
              {testingStatus.progress > 0 ? "Продолжить тестирование" : "Начать тестирование"}
            </button>
          )}

          {testingStatus?.completed && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">
                Тестирование пройдено {testingStatus.assessmentDate &&
                  new Date(testingStatus.assessmentDate).toLocaleDateString()}
              </p>
            </div>
          )}
        </div>

        {/* Моя команда */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-xl font-bold mb-4">Моя команда</h3>

          {myTeam ? (
            <div>
              <div className="mb-4">
                <h4 className="text-2xl font-bold" style={{color: "#ff3391"}}>
                  {myTeam.name}
                </h4>
                <p className="text-gray-600 mt-2">{myTeam.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600">Участников</div>
                  <div className="text-2xl font-bold" style={{color: "#07beff"}}>
                    {myTeam.members?.length || 0}
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600">Баланс команды</div>
                  <div className="text-2xl font-bold" style={{color: "#ff3391"}}>
                    {myTeam.balanceScore || 0}/100
                  </div>
                </div>
              </div>

              <h5 className="font-semibold mb-3">Участники команды</h5>
              <div className="space-y-2">
                {myTeam.members?.map((member: any) => (
                  <div key={member.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold"
                         style={{backgroundColor: "#ff3391"}}>
                      {member.name?.charAt(0) || "?"}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold">{member.name}</div>
                      <div className="text-sm text-gray-600">{member.roleInTeam || "Участник"}</div>
                    </div>
                    {member.profile?.discPrimaryType && (
                      <div className="text-sm px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
                        {member.profile.discPrimaryType}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600">Вы пока не добавлены ни в одну команду</p>
              <p className="text-sm text-gray-500 mt-2">
                Пройдите тестирование, и руководитель добавит вас в команду
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
