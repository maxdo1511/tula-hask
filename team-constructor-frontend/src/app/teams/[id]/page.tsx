"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { teamsApi } from "@/lib/api/teams";
import { profilesApi } from "@/lib/api/profiles";
import { recommendationsApi } from "@/lib/api/recommendations";
import { Team, Profile, Recommendation } from "@/types";
import { toast } from "sonner";

export default function TeamDetailPage() {
  const router = useRouter();
  const params = useParams();
  const teamId = params.id as string;

  const [team, setTeam] = useState<Team | null>(null);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [showAddMember, setShowAddMember] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState("");
  const [loading, setLoading] = useState(true);
  const [generatingRecs, setGeneratingRecs] = useState(false);

  useEffect(() => {
    loadData();
  }, [teamId]);

  const loadData = async () => {
    try {
      const [teamData, profilesData, recsData] = await Promise.all([
        teamsApi.getTeam(teamId),
        profilesApi.getAllProfiles(),
        recommendationsApi.getTeamRecommendations(teamId),
      ]);
      setTeam(teamData);
      setProfiles(profilesData);
      setRecommendations(recsData);
    } catch (error) {
      toast.error("Ошибка загрузки данных");
    } finally {
      setLoading(false);
    }
  };

  const handleAddMember = async () => {
    if (!selectedProfile) return;

    try {
      await teamsApi.addMember(teamId, { profileId: selectedProfile });
      toast.success("Участник добавлен");
      setShowAddMember(false);
      loadData();
    } catch (error) {
      toast.error("Ошибка добавления участника");
    }
  };

  const handleGenerateRecommendations = async () => {
    setGeneratingRecs(true);
    try {
      const recs = await recommendationsApi.generateRecommendations(teamId);
      setRecommendations(recs);
      toast.success("Рекомендации сгенерированы");
    } catch (error) {
      toast.error("Ошибка генерации рекомендаций");
    } finally {
      setGeneratingRecs(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Загрузка...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button onClick={() => router.push("/dashboard")} className="text-gray-600">
            ← Назад к командам
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold">{team?.name}</h1>
            <p className="text-gray-600 mt-2">{team?.description}</p>
          </div>
          <button
            onClick={() => setShowAddMember(true)}
            className="px-6 py-3 rounded-lg font-semibold text-white"
            style={{backgroundColor: "#ff3391"}}
          >
            + Добавить участника
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          {team?.members && team.members.length > 0 ? (
            team.members.map((member) => (
              <div key={member.id} className="bg-white rounded-xl p-6 shadow-sm border">
                <h3 className="font-bold text-lg mb-2">{member.profile.name}</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>DISC: {member.profile.discPrimaryType}</p>
                  <p>Belbin: {member.profile.primaryBelbinRole}</p>
                  <p>Поколение: {member.profile.generation}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-3 bg-white rounded-xl p-12 text-center shadow-sm border">
              <p className="text-gray-600">В команде пока нет участников</p>
            </div>
          )}
        </div>

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Рекомендации</h2>
          <button
            onClick={handleGenerateRecommendations}
            disabled={generatingRecs}
            className="px-6 py-3 rounded-lg font-semibold text-white"
            style={{backgroundColor: "#07beff"}}
          >
            {generatingRecs ? "Генерация..." : "🔄 Сгенерировать рекомендации"}
          </button>
        </div>

        <div className="space-y-4">
          {recommendations.map((rec) => (
            <div key={rec.id} className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">{rec.title}</h3>
                <span
                  className="px-3 py-1 rounded-full text-sm font-semibold text-white"
                  style={{
                    backgroundColor: rec.priority === "HIGH" || rec.priority === "CRITICAL"
                      ? "#ff3391"
                      : "#07beff"
                  }}
                >
                  {rec.priority}
                </span>
              </div>
              <p className="text-gray-700 mb-4">{rec.description}</p>
              {rec.actionItems && rec.actionItems.length > 0 && (
                <div>
                  <p className="font-semibold mb-2">Рекомендуемые действия:</p>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                    {rec.actionItems.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {showAddMember && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-8 max-w-md w-full">
              <h2 className="text-2xl font-bold mb-4">Добавить участника</h2>
              <select
                value={selectedProfile}
                onChange={(e) => setSelectedProfile(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4"
              >
                <option value="">Выберите профиль</option>
                {profiles.map((profile) => (
                  <option key={profile.id} value={profile.id}>
                    {profile.name} ({profile.discPrimaryType} - {profile.primaryBelbinRole})
                  </option>
                ))}
              </select>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowAddMember(false)}
                  className="flex-1 px-6 py-3 rounded-lg border border-gray-300 font-semibold"
                >
                  Отмена
                </button>
                <button
                  onClick={handleAddMember}
                  className="flex-1 px-6 py-3 rounded-lg font-semibold text-white"
                  style={{backgroundColor: "#ff3391"}}
                >
                  Добавить
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
