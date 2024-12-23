import React, { useState } from 'react';
import { Sparkles, Compass, Flask, Feather, Wind, Flame, Droplets } from 'lucide-react';

function App() {
  const [activeRealm, setActiveRealm] = useState('earth');

  const realms = {
    earth: {
      icon: <Sparkles className="w-8 h-8 text-emerald-500" />,
      title: 'Crystal Realm',
      description: 'Master the ancient art of crystal formation',
      status: 'Active',
      color: 'emerald'
    },
    air: {
      icon: <Wind className="w-8 h-8 text-sky-500" />,
      title: 'Quantum Fields',
      description: 'Explore the mysteries of quantum mechanics',
      status: 'Stable',
      color: 'sky'
    },
    fire: {
      icon: <Flame className="w-8 h-8 text-orange-500" />,
      title: 'Transformation Chamber',
      description: 'Harness the power of alchemical transformation',
      status: 'Active',
      color: 'orange'
    },
    water: {
      icon: <Droplets className="w-8 h-8 text-blue-500" />,
      title: 'Flow State',
      description: 'Navigate the currents of consciousness',
      status: 'Optimal',
      color: 'blue'
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flask className="w-6 h-6 text-purple-400" />
            <h1 className="text-xl font-bold">The Alchemist's Journey</h1>
          </div>
          <nav className="flex gap-4">
            <button className="hover:text-purple-400 transition-colors">
              <Compass className="w-5 h-5" />
            </button>
            <button className="hover:text-purple-400 transition-colors">
              <Feather className="w-5 h-5" />
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(realms).map(([key, realm]) => (
            <div
              key={key}
              className={\`bg-gray-800 rounded-lg p-6 border-2 \${
                activeRealm === key
                  ? \`border-\${realm.color}-500\`
                  : 'border-gray-700'
              } hover:border-\${realm.color}-500 transition-colors cursor-pointer\`}
              onClick={() => setActiveRealm(key)}
            >
              <div className="flex items-center gap-4 mb-4">
                {realm.icon}
                <div>
                  <h2 className="font-bold text-lg">{realm.title}</h2>
                  <p className={\`text-sm text-\${realm.color}-400\`}>{realm.status}</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">{realm.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-lg font-bold mb-4">Quick Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 text-sm">Active Quests</p>
                <p className="text-2xl font-bold text-purple-400">42</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">System Uptime</p>
                <p className="text-2xl font-bold text-green-400">89%</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-lg font-bold mb-4">Recent Updates</h3>
            <ul className="space-y-2">
              <li className="text-sm text-gray-400">New Alchemy System</li>
              <li className="text-sm text-gray-400">Enhanced Quest Lines</li>
              <li className="text-sm text-gray-400">Improved NPC Interactions</li>
            </ul>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              <button className="bg-purple-500 hover:bg-purple-600 text-white rounded px-3 py-1 text-sm transition-colors">
                New Quest
              </button>
              <button className="bg-gray-700 hover:bg-gray-600 text-white rounded px-3 py-1 text-sm transition-colors">
                Manage NPCs
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;