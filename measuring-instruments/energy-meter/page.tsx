'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

export default function EnergyMeterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3 flex-wrap">
            <Badge className="bg-orange-600">Energy Measurement</Badge>
            <Badge className="bg-yellow-600">Kilowatt-hour (kWh)</Badge>
            <Badge className="bg-red-600">Integrated Power</Badge>
          </div>
          <h1 className="text-4xl font-bold mb-2">Energy Meters (1-Phase & 3-Phase)</h1>
          <p className="text-xl text-gray-600">
            Measures cumulative electrical energy consumption over time (kWh)
          </p>
        </div>

        <Tabs defaultValue="definition" className="mb-8">
          <TabsList className="grid w-full grid-cols-5 mb-6">
            <TabsTrigger value="definition">Definition</TabsTrigger>
            <TabsTrigger value="principle">Principle</TabsTrigger>
            <TabsTrigger value="construction">Construction</TabsTrigger>
            <TabsTrigger value="working">Working</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
          </TabsList>

          <TabsContent value="definition">
            <Card>
              <CardHeader>
                <CardTitle>Definition & Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">What is an Energy Meter?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    An energy meter (also called an electricity meter or kilowatt-hour meter) is an instrument that
                    measures the total amount of electrical energy consumed by a load over a period of time. It integrates
                    power over time to provide cumulative energy consumption in kilowatt-hours (kWh).
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-2">Key Characteristics</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Measurement:</span>
                      <span>Energy (kWh) = ∫P dt over time period</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Type:</span>
                      <span>Induction type (most common), now digital also available</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Display:</span>
                      <span>Mechanical meter (dial + rotating disk) or digital</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Accuracy Class:</span>
                      <span>Class 0.2, 0.5, 1, or 2</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Dial Reading:</span>
                      <span>Cumulative kWh (changes continuously)</span>
                    </li>
                  </ul>
                </div>

                <Alert className="bg-orange-50 border-orange-300">
                  <AlertTitle className="text-orange-900">Utility Standard Meter</AlertTitle>
                  <AlertDescription className="text-orange-800">
                    Energy meters are the standard instrument used by electric utilities to bill customers for power
                    consumption. They run 24/7 and integrate power over billing periods.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="principle">
            <Card>
              <CardHeader>
                <CardTitle>Physical Principles</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">Energy Concept</h3>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <p className="font-semibold text-orange-900 mb-2">Energy vs Power:</p>
                    <div className="bg-white p-3 rounded font-mono text-center text-sm">
                      <p>Energy W = ∫P dt (Watt-hours)</p>
                      <p className="mt-2">Or: W = P × t (for constant power)</p>
                      <p className="mt-2">1 kilowatt-hour (kWh) = 1000 Wh</p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="bg-yellow-50 p-3 rounded-lg">
                      <p className="font-semibold text-yellow-900 text-sm">DC Energy Meter:</p>
                      <p className="text-sm text-gray-700 mt-1">W = V × I × t (simple multiplication)</p>
                    </div>
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <p className="font-semibold text-blue-900 text-sm">AC Energy Meter (1-phase):</p>
                      <p className="text-sm text-gray-700 mt-1">W = ∫V×I×cos φ dt</p>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg">
                      <p className="font-semibold text-green-900 text-sm">AC Energy Meter (3-phase):</p>
                      <p className="text-sm text-gray-700 mt-1">
                        W = ∫(V_R×I_R + V_Y×I_Y + V_B×I_B)×cos φ dt
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Induction Type Meter Principle</h3>
                  <p className="text-gray-700 mb-3">
                    Mechanical energy meters use electromagnetic induction to rotate a disk at a speed proportional to
                    power. The disk rotation is counted to measure energy.
                  </p>
                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-300">
                    <p className="font-semibold text-purple-900 mb-2">Disk Rotation Speed:</p>
                    <div className="bg-white p-2 rounded text-center font-mono text-sm">
                      Speed (rpm) ∝ Power (W)
                    </div>
                    <p className="text-sm text-gray-700 mt-2">
                      Number of rotations ∝ Total energy consumed. Each complete rotation = specific kWh value (e.g.,
                      0.5 kWh per revolution)
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="construction">
            <Card>
              <CardHeader>
                <CardTitle>Construction & Design</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">Induction Meter Components</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      {
                        title: 'Current Coil',
                        desc: 'Low resistance, few turns. Connected in series. Carries load current.',
                      },
                      {
                        title: 'Voltage Coil',
                        desc: 'High resistance, many turns. Connected in parallel. Senses supply voltage.',
                      },
                      {
                        title: 'Permanent Magnets',
                        desc: 'Creates damping force. Prevents meter from running away at high load.',
                      },
                      {
                        title: 'Aluminum Disk',
                        desc: 'Rotates in the magnetic field. Induced currents create rotation torque.',
                      },
                      {
                        title: 'Geared Counter',
                        desc: 'Mechanical counter with dials showing kWh consumed. Multiple digit readout.',
                      },
                      {
                        title: 'Shaft & Bearings',
                        desc: 'Supports disk rotation with low friction. Usually jeweled bearings.',
                      },
                    ].map((comp, idx) => (
                      <div key={idx} className="bg-orange-50 p-3 rounded-lg border border-orange-200">
                        <p className="font-semibold text-orange-900">{comp.title}</p>
                        <p className="text-sm text-gray-700 mt-1">{comp.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">1-Phase vs 3-Phase Meters</h3>
                  <div className="space-y-4">
                    <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
                      <h4 className="font-semibold text-yellow-900 mb-2">1-Phase Meter</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Single phase input (230V AC typical)</li>
                        <li>• One current coil and one voltage coil</li>
                        <li>• Single rotating disk</li>
                        <li>• Residential buildings and small loads</li>
                        <li>• Simpler, cheaper construction</li>
                      </ul>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                      <h4 className="font-semibold text-blue-900 mb-2">3-Phase Meter</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Three phase inputs (400V AC typical)</li>
                        <li>• Three current coils and three voltage coils</li>
                        <li>• One or multiple rotating disks combined</li>
                        <li>• Industrial buildings and large loads</li>
                        <li>• Measures total power from all three phases</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="working">
            <Card>
              <CardHeader>
                <CardTitle>Working Principle</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">Step-by-Step Operation</h3>
                  <div className="space-y-3">
                    {[
                      {
                        step: 1,
                        title: 'Load Current Path',
                        desc: 'Current flows through current coil (series connection). Creates primary magnetic field.',
                      },
                      {
                        step: 2,
                        title: 'Voltage Sensing',
                        desc: 'Supply voltage appears across voltage coil (parallel connection). Creates secondary field.',
                      },
                      {
                        step: 3,
                        title: 'Disk Interaction',
                        desc: 'Magnetic fields pass through aluminum disk. Induce currents in disk (eddy currents).',
                      },
                      {
                        step: 4,
                        title: 'Torque Generation',
                        desc: 'Interaction of induced currents with magnetic field creates rotation torque.',
                      },
                      {
                        step: 5,
                        title: 'Proportional Rotation',
                        desc: 'Disk rotates at speed proportional to power (V×I×cos φ). Higher power = faster rotation.',
                      },
                      {
                        step: 6,
                        title: 'Energy Accumulation',
                        desc: 'Number of disk rotations counted by mechanical counter. Each rotation = specific kWh.',
                      },
                    ].map((item) => (
                      <div key={item.step} className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                        <div className="flex gap-3">
                          <div className="min-w-fit">
                            <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold">
                              {item.step}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold text-orange-900">{item.title}</h4>
                            <p className="text-sm text-gray-700">{item.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg border border-purple-300">
                  <h3 className="font-bold text-purple-900 mb-2">Meter Constant</h3>
                  <p className="text-sm text-gray-700 mb-2">
                    Every meter has a constant relating rotations to energy:
                  </p>
                  <div className="text-center font-mono text-sm bg-white p-2 rounded">
                    Energy (kWh) = (Number of rotations) / (Meter constant)
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    Example: If meter constant = 1000, then 1000 rotations = 1 kWh
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="advanced">
            <Card>
              <CardHeader>
                <CardTitle>Advanced Topics & Applications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">Meter Reading & Interpretation</h3>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="font-semibold text-blue-900 mb-3">Reading Mechanical Meter:</p>
                    <ul className="text-sm text-gray-700 space-y-2">
                      <li>• Typically 5 dials showing tens of thousands, thousands, hundreds, tens, units</li>
                      <li>• Read left to right, like odometer in car</li>
                      <li>• Each pointer position represents 1 digit</li>
                      <li>• Meter records cumulative kWh (always increases or stays same)</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Meter Types & Technologies</h3>
                  <div className="space-y-3">
                    {[
                      {
                        name: 'Induction Meter',
                        desc: 'Mechanical rotating disk. Most reliable, no electronics, long life.',
                        age: 'Traditional (100+ years)',
                      },
                      {
                        name: 'Electronic Meter',
                        desc: 'Measures V, I digitally, calculates power electronically.',
                        age: 'Modern (20+ years)',
                      },
                      {
                        name: 'Smart Meter',
                        desc: 'Digital with communications. Remote reading, usage tracking.',
                        age: 'Current standard',
                      },
                      {
                        name: 'IoT/Connected Meter',
                        desc: 'Real-time monitoring, demand response, time-of-use pricing.',
                        age: 'Future of metering',
                      },
                    ].map((type, idx) => (
                      <div key={idx} className="bg-gradient-to-r from-orange-100 to-orange-50 p-3 rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold text-orange-900">{type.name}</p>
                            <p className="text-sm text-gray-700 mt-1">{type.desc}</p>
                          </div>
                          <span className="bg-orange-200 text-orange-900 text-xs px-2 py-1 rounded">{type.age}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Applications & Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      'Utility billing (main application)',
                      'Industrial energy monitoring',
                      'Demand-side management',
                      'Time-of-use tariff billing',
                      'Renewable energy tracking',
                      'Building energy management',
                      'Load profiling analysis',
                      'Grid load forecasting',
                    ].map((app, idx) => (
                      <div key={idx} className="bg-orange-100 p-3 rounded-lg">
                        <p className="font-semibold text-orange-900 text-sm">{app}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Advantages & Disadvantages</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-green-700 mb-3">✓ Advantages (Mechanical)</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Simple, reliable, long lifespan 20-30 years+</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>No batteries, no calibration drift</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Accurate (Class 1 or 2)</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Cheap to manufacture</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-red-700 mb-3">✗ Disadvantages (Mechanical)</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Manual meter reading required</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>No detailed usage data</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Hard to detect tampering</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Cannot do time-of-use billing</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
