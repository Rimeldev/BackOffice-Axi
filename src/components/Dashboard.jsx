import React from 'react'

import HeroSection from '../components/Herosection';
import DashboardStats from '../components/DashboardStats';
import DashboardCharts from '../components/DashboardCharts';
import DashboardStands from '../components/DashboardStands';
import StandsRecents from '../components/StandTable';
import {useEffect }  from 'react';
import { useState } from 'react';
import Loader from '../components/Loader';


export default function Dashboard() {

    const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 🕐 Simulation ou appel API global
    const loadData = async () => {
      try {
        // Ici tu pourrais faire des appels parallèles, ex :
        // const [stands, stats, charts] = await Promise.all([
        //   fetch("/api/stand/all").then(r => r.json()),
        //   fetch("/api/stats").then(r => r.json()),
        //   fetch("/api/charts").then(r => r.json())
        // ]);

        // Simulation d’un petit temps de chargement :
        await new Promise(resolve => setTimeout(resolve, 2000));
      } catch (error) {
        console.error("Erreur de chargement du dashboard :", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return <Loader />; // 🌀 Un seul loader pour toute la page
  }
  return (
    <div className="space-y-8 animate-fadeIn">

       <HeroSection />
      <DashboardStats />
       <DashboardCharts />
        <DashboardStands />
        <StandsRecents />
    </div>
  )
}
