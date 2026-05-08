'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

export default function WattmeterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3 flex-wrap">
            <Badge className="bg-purple-600">Power Measurement</Badge>
            <Badge className="bg-yellow-600">AC/DC</Badge>
            <Badge className="bg-red-600">Real Power</Badge>
          </div>
          <h1 className="text-4xl font-bold mb-2">Wattmeter</h1>
          <p className="text-xl text-gray-600">
            Measures electrical power consumption in AC and DC circuits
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
                  <h3 className="font-bold text-lg mb-2">What is a Wattmeter?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    A wattmeter is an instrument that measures real power (true power) consumption in an electrical
                    circuit. It combines the functions of ammeter (current measurement) and voltmeter (voltage
                    measurement) with a correlation between them to measure actual power being consumed.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-2">Key Characteristics</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Measurement:</span>
                      <span>Real power (W) = V × I × cos φ</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Type:</span>
                      <span>Dynamometer type (moving coil and fixed coil)</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Accuracy:</span>
                      <span>Class 0.5, 1, or 2</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Connection:</span>
                      <span>Two coils - one in series (fixed), one with voltage</span>
                    </li>
                  </ul>
                </div>

                <Alert className="bg-purple-50 border-purple-300">
                  <AlertTitle className="text-purple-900">Real Power Measurement</AlertTitle>
                  <AlertDescription className="text-purple-800">
                    Wattmeters specifically measure real power, accounting for phase angle between voltage and current.
                    This is different from apparent power (V×I) in AC circuits.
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
                  <h3 className="font-bold text-lg mb-3">Power Expressions</h3>
                  <div className="space-y-3">
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <p className="font-semibold text-purple-900 mb-2">DC Power:</p>
                      <div className="bg-white p-2 rounded text-center font-mono">P = V × I (Watts)</div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="font-semibold text-blue-900 mb-2">AC Power (Real/True/Active):</p>
                      <div className="bg-white p-2 rounded text-center font-mono">
                        <p>P = V × I × cos φ (Watts)</p>
                        <p className="text-sm mt-2">φ = phase angle between V and I</p>
                      </div>
                    </div>
                    <div className="bg-amber-50 p-4 rounded-lg">
                      <p className="font-semibold text-amber-900 mb-2">Instantaneous Power:</p>
                      <div className="bg-white p-2 rounded text-center font-mono text-sm">
                        <p>p(t) = v(t) × i(t) = VI cos φ [1 + cos(2ωt)]</p>
                        <p className="mt-1">+ (VI sin φ) sin(2ωt)</p>
                        <p className="text-xs mt-2">Average power = VI cos φ</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Wattmeter Operation Principle</h3>
                  <p className="text-gray-700 mb-3">
                    A wattmeter has TWO coils working together:
                  </p>
                  <div className="space-y-2">
                    <div className="bg-green-50 p-3 rounded-lg">
                      <p className="font-semibold text-green-900">Fixed Current Coil (Ammeter Coil):</p>
                      <p className="text-sm text-gray-700 mt-1">
                        Low resistance, connected in SERIES with circuit. Carries load current I.
                      </p>
                    </div>
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <p className="font-semibold text-blue-900">Moving Voltage Coil (Voltmeter Coil):</p>
                      <p className="text-sm text-gray-700 mt-1">
                        High resistance, connected in PARALLEL across load. Sensing voltage V.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-red-100 p-4 rounded-lg border border-red-300">
                  <p className="font-semibold text-red-900 mb-2">Deflecting Torque:</p>
                  <div className="bg-white p-3 rounded font-mono text-center text-sm">
                    <p>τd = K × V × I × cos φ</p>
                    <p className="mt-2">At steady state:</p>
                    <p>Pointer deflection ∝ P = V × I × cos φ</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="construction">
            <Card>
              <CardHeader>
                <CardTitle>Construction & Circuit Connections</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">Components Overview</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      {
                        title: 'Fixed Current Coil',
                        desc: 'Low resistance coil (few turns of thick wire), carries full load current',
                      },
                      {
                        title: 'Moving Coil (Voltage Coil)',
                        desc: 'High resistance coil (many turns of thin wire), connected across potential',
                      },
                      {
                        title: 'Movable System',
                        desc: 'Moving coil rotates on pivot bearings, attached to pointer on scale',
                      },
                      {
                        title: 'Control Springs',
                        desc: 'Provides restoring torque, proportional to deflection angle',
                      },
                      {
                        title: 'Damping System',
                        desc: 'Eddy current or air damping to prevent pointer oscillation',
                      },
                      {
                        title: 'Scale',
                        desc: 'Calibrated in Watts (W), usually 0-50W to 0-10kW ranges',
                      },
                    ].map((comp, idx) => (
                      <div key={idx} className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                        <p className="font-semibold text-purple-900">{comp.title}</p>
                        <p className="text-sm text-gray-700 mt-1">{comp.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Circuit Connection Diagram</h3>
                  <div className="bg-white p-6 rounded-lg border border-gray-300">
                    <svg viewBox="0 0 600 400" className="w-full max-w-2xl mx-auto">
                      {/* Source */}
                      <circle cx="80" cy="200" r="40" fill="#FFF" stroke="#000" strokeWidth="2" />
                      <text x="80" y="210" fontSize="12" fontWeight="bold" textAnchor="middle">
                        AC/DC
                      </text>

                      {/* Current path (fixed coil) */}
                      <line x1="120" y1="200" x2="200" y2="200" stroke="#000" strokeWidth="2" />
                      <rect x="200" y="185" width="60" height="30" fill="#E8F4F8" stroke="#000" strokeWidth="2" />
                      <text x="230" y="205" fontSize="10" fontWeight="bold" textAnchor="middle">
                        CC
                      </text>
                      <line x1="260" y1="200" x2="350" y2="200" stroke="#000" strokeWidth="2" />

                      {/* Load */}
                      <rect x="350" y="180" width="50" height="40" fill="#FFE8C8" stroke="#000" strokeWidth="2" />
                      <text x="375" y="205" fontSize="10" fontWeight="bold" textAnchor="middle">
                        Load
                      </text>
                      <line x1="400" y1="200" x2="500" y2="200" stroke="#000" strokeWidth="2" />

                      {/* Return to source */}
                      <line x1="500" y1="200" x2="120" y2="200" stroke="#000" strokeWidth="2" />

                      {/* Voltage measurement path */}
                      <line x1="350" y1="180" x2="350" y2="100" stroke="#FF6B6B" strokeWidth="2" />
                      <rect x="310" y="80" width="80" height="40" fill="#FFE8E8" stroke="#FF6B6B" strokeWidth="2" />
                      <text x="350" y="105" fontSize="10" fontWeight="bold" textAnchor="middle">
                        VC
                      </text>
                      <line x1="350" y1="80" x2="350" y2="40" stroke="#FF6B6B" strokeWidth="2" />
                      <line x1="350" y1="40" x2="400" y2="40" stroke="#FF6B6B" strokeWidth="2" />
                      <line x1="400" y1="40" x2="400" y2="220" stroke="#FF6B6B" strokeWidth="2" />
                      <line x1="400" y1="220" x2="350" y2="220" stroke="#FF6B6B" strokeWidth="2" />

                      {/* Labels */}
                      <text x="300" y="350" fontSize="12" fontWeight="bold" textAnchor="middle">
                        CC = Current Coil (Series)
                      </text>
                      <text x="300" y="375" fontSize="12" fontWeight="bold" textAnchor="middle">
                        VC = Voltage Coil (Parallel)
                      </text>
                    </svg>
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
                  <h3 className="font-bold text-lg mb-3">How Wattmeter Works</h3>
                  <div className="space-y-3">
                    {[
                      {
                        step: 1,
                        title: 'Current through Fixed Coil',
                        desc: 'Load current flows through the fixed current coil (low resistance), creating magnetic field proportional to I.',
                      },
                      {
                        step: 2,
                        title: 'Voltage across Moving Coil',
                        desc: 'Voltage across load is applied across moving coil (high resistance), creating field proportional to V.',
                      },
                      {
                        step: 3,
                        title: 'Magnetic Field Interaction',
                        desc: 'The two magnetic fields interact. The moving coil is in the field created by fixed coil.',
                      },
                      {
                        step: 4,
                        title: 'Phase-Dependent Torque',
                        desc: 'Deflecting torque depends on both I and V AND their phase relationship (cos φ).',
                      },
                      {
                        step: 5,
                        title: 'Equilibrium Position',
                        desc: 'Spring torque balances magnetic torque. Pointer stops at position proportional to V×I×cos φ.',
                      },
                      {
                        step: 6,
                        title: 'Power Reading',
                        desc: 'Scale directly reads real power in Watts: P = V × I × cos φ',
                      },
                    ].map((item) => (
                      <div key={item.step} className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
                        <div className="flex gap-3">
                          <div className="min-w-fit">
                            <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                              {item.step}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold text-purple-900">{item.title}</h4>
                            <p className="text-sm text-gray-700">{item.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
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
                  <h3 className="font-bold text-lg mb-3">Torque Relations</h3>
                  <div className="space-y-3">
                    <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
                      <h4 className="font-semibold text-purple-900 mb-2">Deflecting Torque</h4>
                      <div className="bg-white p-2 rounded text-sm font-mono text-center mb-2">
                        τd = K × V × I × cos φ
                      </div>
                      <p className="text-sm text-gray-700">
                        Only the component of voltage in phase with current contributes to deflection.
                      </p>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                      <h4 className="font-semibold text-blue-900 mb-2">Controlling Torque</h4>
                      <div className="bg-white p-2 rounded text-sm font-mono text-center mb-2">
                        τc = S × θ
                      </div>
                      <p className="text-sm text-gray-700">Spring torque provides restoring force.</p>
                    </div>

                    <div className="bg-amber-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-amber-900 mb-2">At Equilibrium:</h4>
                      <div className="text-sm text-gray-700">
                        <div className="bg-white p-2 rounded text-center font-mono">
                          Reading ∝ V × I × cos φ = Real Power (Watts)
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Types of Wattmeters</h3>
                  <div className="space-y-3">
                    {[
                      {
                        name: 'Electrodynamic Wattmeter',
                        desc: 'Most common, uses moving coil in field of fixed coil. Accurate for both AC and DC.',
                      },
                      {
                        name: 'Induction Wattmeter',
                        desc: 'Uses rotating disk, induced currents. Primarily for AC power measurement.',
                      },
                      {
                        name: 'Digital Wattmeter',
                        desc: 'Electronic measurement, LCD display. Modern, highly accurate option.',
                      },
                      {
                        name: 'RF Wattmeter',
                        desc: 'Measures power at radio frequencies. Used in telecommunications.',
                      },
                    ].map((type, idx) => (
                      <div key={idx} className="bg-gradient-to-r from-purple-100 to-purple-50 p-3 rounded-lg">
                        <p className="font-semibold text-purple-900">{type.name}</p>
                        <p className="text-sm text-gray-700 mt-1">{type.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Applications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      'Industrial power monitoring',
                      'Energy audits',
                      'Laboratory measurements',
                      'Electrical distribution panels',
                      'Motor efficiency testing',
                      'Renewable energy systems',
                      'Building energy management',
                      'Equipment performance testing',
                    ].map((app, idx) => (
                      <div key={idx} className="bg-purple-100 p-3 rounded-lg">
                        <p className="font-semibold text-purple-900 text-sm">{app}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Advantages & Disadvantages</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-green-700 mb-3">✓ Advantages</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Measures true power directly</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>AC and DC compatible</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Accounts for power factor</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Accurate measurements</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-red-700 mb-3">✗ Disadvantages</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>More complex than ammeter/voltmeter</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Requires proper connection (polarity)</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Can be damaged by overload</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>More expensive than simple meters</span>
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
