"use client";
import React, { useEffect, useState } from 'react';
import Header from '@/components/Dashboard/Header';
import Sidebar from '@/components/Dashboard/Sidebar';
import { db } from "@/lib/firebase";
import { collection, onSnapshot } from "firebase/firestore";
import { BarChart, Users, Award, TrendingUp } from 'lucide-react';

export default function AnalyticsPage() {
  const [stats, setStats] = useState({
    total: 0,
    catA: 0,
    catB: 0,
    catC: 0
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "profs"), (snapshot) => {
      const profs = snapshot.docs.map(doc => doc.data());
      setStats({
        total: profs.length,
        catA: profs.filter(p => p.cat === 'A').length,
        catB: profs.filter(p => p.cat === 'B').length,
        catC: profs.filter(p => p.cat === 'C').length,
      });
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Tableau de Bord Analytique</h1>
          
          {/* Cartes KPI */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard title="Total Professeurs" value={stats.total} icon={Users} color="bg-blue-500" />
            <StatCard title="Catégorie A" value={stats.catA} icon={Award} color="bg-green-500" />
            <StatCard title="Catégorie B" value={stats.catB} icon={TrendingUp} color="bg-orange-500" />
            <StatCard title="Catégorie C" value={stats.catC} icon={BarChart} color="bg-purple-500" />
          </div>

          {/* Section Graphique */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Répartition par Catégorie</h3>
            <div className="flex items-end space-x-4 h-64 border-b border-gray-200 pb-4">
               {/* Barres simples CSS proportionnelles */}
               <Bar label="Cat A" value={stats.catA} total={stats.total} color="bg-green-500" />
               <Bar label="Cat B" value={stats.catB} total={stats.total} color="bg-orange-500" />
               <Bar label="Cat C" value={stats.catC} total={stats.total} color="bg-purple-500" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// Petits composants pour rendre le code propre
function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase">{title}</p>
          <h3 className="text-2xl font-bold text-gray-800 mt-1">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg ${color} text-white shadow-lg shadow-${color}/30`}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

function Bar({ label, value, total, color }) {
  // Calcul de la hauteur en pourcentage (min 10% pour visibilité)
  const height = total > 0 ? Math.max((value / total) * 100, 10) : 0;
  
  return (
    <div className="flex flex-col items-center flex-1 h-full justify-end group">
      <div className="mb-2 text-sm font-bold text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
        {value}
      </div>
      <div 
        className={`w-full max-w-[60px] rounded-t-lg ${color} transition-all duration-500 ease-out`} 
        style={{ height: `${height}%` }}
      ></div>
      <div className="mt-3 text-sm font-medium text-gray-500">{label}</div>
    </div>
  );
}