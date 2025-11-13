import { CodonWheel } from './components/CodonWheel';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col p-8">
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center mb-8 bg-white/50 backdrop-blur-sm rounded-lg p-6 shadow-sm">
          <h1 className="mb-2">Digital Codon Wheel</h1>
          <p className="text-gray-600">Click through the bases from center to outer ring to discover amino acids</p>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <CodonWheel />
      </div>
    </div>
  );
}