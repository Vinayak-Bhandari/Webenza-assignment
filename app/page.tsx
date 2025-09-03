'use client';

import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import Statistics from '../components/Statistics';
import EventsCarousel from '../components/EventsCarousel';
import Portfolio from '../components/Portfolio';
import ProjectShowcase from '../components/ProjectShowcase';

interface HomepageData {
  hero: {
    title: string;
    description: string;
    subtitle: string;
  };
  statistics: {
    title: string;
    subtitle: string;
    stats: Array<{
      number: string;
      label: string;
      description?: string;
    }>;
  };
  events: {
    title: string;
    currentEvent: {
      title: string;
      description: string;
      images: string[];
    };
  };
  portfolio: {
    title: string;
    projects: Array<{
      id: number;
      image: string;
      title: string;
    }>;
  };
  showcaseProjects: Array<{
    id: string;
    title: string;
    description: string;
    image: string;
    brand?: string;
    brands?: string[];
  }>;
}

export default function Home() {
  const [data, setData] = useState<HomepageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/homepage');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error('Error fetching homepage data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Error loading page data</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <Hero 
        title={data.hero.title}
        description={data.hero.description}
        subtitle={data.hero.subtitle}
      />
      
      <Statistics 
        title={data.statistics.title}
        subtitle={data.statistics.subtitle}
        stats={data.statistics.stats}
      />
      
      <EventsCarousel 
        title={data.events.title}
        currentEvent={data.events.currentEvent}
      />
      
      <Portfolio 
        title={data.portfolio.title}
        projects={data.portfolio.projects}
      />
      
      <ProjectShowcase projects={data.showcaseProjects} />
    </main>
  );
}