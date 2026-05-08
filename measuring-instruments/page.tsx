import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const instruments = [
  {
    id: 'pmmc',
    title: 'PMMC (Permanent Magnet Moving Coil)',
    description: 'Most sensitive and accurate DC measuring instrument',
    color: 'bg-blue-50 border-blue-200',
  },
  {
    id: 'moving-iron',
    title: 'Moving Iron Coil Dynamometer',
    description: 'AC measuring instrument based on magnetic field interaction',
    color: 'bg-green-50 border-green-200',
  },
  {
    id: 'wattmeter',
    title: 'Wattmeter',
    description: 'Measures power consumption in AC circuits',
    color: 'bg-purple-50 border-purple-200',
  },
  {
    id: 'energy-meter',
    title: '1-Phase & 3-Phase Energy Meter',
    description: 'Measures electrical energy consumption over time',
    color: 'bg-orange-50 border-orange-200',
  },
  {
    id: 'power-factor',
    title: 'Power Factor Meter',
    description: 'Measures power factor (cos φ) in AC circuits',
    color: 'bg-pink-50 border-pink-200',
  },
  {
    id: 'frequency',
    title: 'Frequency Meter',
    description: 'Measures frequency of AC signals',
    color: 'bg-cyan-50 border-cyan-200',
  },
  {
    id: 'demand-indicator',
    title: 'Maximum Demand Indicator',
    description: 'Records peak power demand during specific periods',
    color: 'bg-indigo-50 border-indigo-200',
  },
  {
    id: 'cro',
    title: 'CRO (Cathode Ray Oscilloscope)',
    description: 'Visualizes and analyzes electrical waveforms',
    color: 'bg-teal-50 border-teal-200',
  },
  {
    id: 'torques',
    title: 'Torques in Measuring Instruments',
    description: 'Deflecting, Controlling & Damping Torques Theory',
    color: 'bg-slate-50 border-slate-200',
  },
];

export default function MeasuringInstrumentsHome() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold gradient-text mb-4">
            Measuring Instruments Comprehensive Guide
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Complete detailed education on electrical measuring instruments including construction,
            working principles, torques, and practical applications
          </p>
        </div>

        {/* Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {instruments.map((instrument) => (
            <Link key={instrument.id} href={`/measuring-instruments/${instrument.id}`}>
              <Card className={`h-full cursor-pointer hover:shadow-lg transition-shadow ${instrument.color} border-2`}>
                <CardHeader>
                  <CardTitle className="text-lg">{instrument.title}</CardTitle>
                  <CardDescription>{instrument.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    Learn More →
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Quick Reference */}
        <Card className="bg-white border-2 border-gray-200">
          <CardHeader>
            <CardTitle>📚 What You'll Learn</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-blue-600 mb-2">Construction</h3>
                <p className="text-sm text-gray-600">Detailed diagrams and components of each instrument</p>
              </div>
              <div>
                <h3 className="font-semibold text-green-600 mb-2">Working Principle</h3>
                <p className="text-sm text-gray-600">Theory, physics, and operational mechanisms</p>
              </div>
              <div>
                <h3 className="font-semibold text-purple-600 mb-2">Torques</h3>
                <p className="text-sm text-gray-600">Deflecting, controlling, and damping torques explained</p>
              </div>
              <div>
                <h3 className="font-semibold text-orange-600 mb-2">Simulations</h3>
                <p className="text-sm text-gray-600">Interactive animations and visual demonstrations</p>
              </div>
              <div>
                <h3 className="font-semibold text-pink-600 mb-2">Applications</h3>
                <p className="text-sm text-gray-600">Real-world uses and practical implementations</p>
              </div>
              <div>
                <h3 className="font-semibold text-cyan-600 mb-2">Pros & Cons</h3>
                <p className="text-sm text-gray-600">Advantages and disadvantages of each instrument</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <style>{`
        .gradient-text {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>
    </div>
  );
}
