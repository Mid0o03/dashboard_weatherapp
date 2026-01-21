import React from 'react';
import { Header } from './components/Header';
import { MainWeather } from './components/MainWeather';
import { SidebarWidgets } from './components/SidebarWidgets';
import { RadarMap } from './components/RadarMap';
import { Dock } from './components/Dock';
import { WeatherData } from './types';

// Mock Data
const MOCK_DATA: WeatherData = {
  location: "San Francisco, CA",
  date: "Wednesday, 14 Oct",
  currentTemp: 72,
  condition: "Mostly Clear",
  high: 78,
  low: 65,
  hourly: [
    { time: "Now", temp: 72, isNow: true },
    { time: "1 PM", temp: 74 },
    { time: "2 PM", temp: 76 },
    { time: "3 PM", temp: 73 },
    { time: "4 PM", temp: 69 },
  ],
  stats: {
    humidity: 45,
    dewPoint: 54,
    windSpeed: 12,
    windDirection: "North West",
    uvIndex: 6,
    uvLevel: "High"
  }
};

const App: React.FC = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col p-4 md:p-8 overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="fixed top-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary/10 blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-600/20 blur-[100px] pointer-events-none z-0"></div>

      <Header />

      <main className="relative z-10 flex flex-1 flex-col gap-6 w-full max-w-5xl mx-auto mb-24">
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-stretch">
          {/* Main Card Section */}
          <div className="lg:col-span-8 w-full h-full min-h-[400px]">
            <MainWeather 
              currentTemp={MOCK_DATA.currentTemp} 
              condition={MOCK_DATA.condition}
              high={MOCK_DATA.high}
              low={MOCK_DATA.low}
              hourly={MOCK_DATA.hourly}
            />
          </div>

          {/* Sidebar Widgets Section */}
          <div className="lg:col-span-4 h-full">
            <SidebarWidgets stats={MOCK_DATA.stats} />
          </div>
        </div>

        {/* Radar Map Section */}
        <div className="w-full">
          <RadarMap />
        </div>
      </main>

      <Dock />
    </div>
  );
};

export default App;