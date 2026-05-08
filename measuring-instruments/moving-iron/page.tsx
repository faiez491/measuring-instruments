'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

export default function MovingIronPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3 flex-wrap">
            <Badge className="bg-green-600">Analog Instrument</Badge>
            <Badge className="bg-yellow-600">AC/DC Measurement</Badge>
            <Badge className="bg-blue-600">Magnetic Interaction</Badge>
          </div>
          <h1 className="text-4xl font-bold mb-2">Moving Iron Coil Dynamometer</h1>
          <p className="text-xl text-gray-600">
            Universal AC and DC measuring instrument based on magnetic field interaction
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

          {/* Definition Tab */}
          <TabsContent value="definition">
            <Card>
              <CardHeader>
                <CardTitle>Definition & Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">What is Moving Iron Dynamometer?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    A Moving Iron Dynamometer is an analog measuring instrument that works on the principle of magnetic
                    field interaction between a fixed coil and a movable iron piece. Unlike PMMC which requires permanent
                    magnets, this instrument can measure both AC and DC by using the magnetic field created by the
                    current being measured itself.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-2">Key Characteristics</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Types:</span>
                      <span>Attraction type and Repulsion type</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Measurement:</span>
                      <span>AC and DC (Universal instrument)</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Accuracy:</span>
                      <span>1.5% to 2.5% (Class 1.5 or 2.5)</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Scale:</span>
                      <span>Non-linear (crowded at start, spread out at end)</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Current Range:</span>
                      <span>0.1 A to 100+ A</span>
                    </li>
                  </ul>
                </div>

                <Alert className="bg-green-50 border-green-300">
                  <AlertTitle className="text-green-900">Universal Instrument</AlertTitle>
                  <AlertDescription className="text-green-800">
                    The main advantage is that it works on both AC and DC without any modification. The torque is always
                    attractive (repulsive in repulsion type) regardless of current direction, making it ideal for
                    industrial measurements.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Principle Tab */}
          <TabsContent value="principle">
            <Card>
              <CardHeader>
                <CardTitle>Physical Principles</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">Operating Principle</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    The Moving Iron Dynamometer works on the principle that soft iron pieces are attracted to regions
                    of strong magnetic field. When current flows through the fixed coil, it creates a magnetic field.
                    The movable iron piece (or a piece of soft iron) experiences a force toward the stronger field
                    region.
                  </p>

                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <h4 className="font-semibold mb-2">Key Physics Concept:</h4>
                    <p className="text-sm text-gray-700 mb-2">
                      The force on a magnetic material in a non-uniform field is:
                    </p>
                    <div className="text-center font-mono text-sm bg-white p-2 rounded">
                      F = (m × ∇B) / μ₀
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      Where m is magnetic moment, ∇B is magnetic field gradient, and μ₀ is permeability
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-2">Why It Works with AC and DC</h3>
                  <div className="space-y-3">
                    <div className="bg-yellow-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-yellow-900 mb-2">AC Current:</h4>
                      <p className="text-sm text-gray-700">
                        Even though AC reverses direction, the magnetic field strength remains proportional to I². The
                        instantaneous power is proportional to sin²(ωt), which averages to a constant value, providing a
                        steady deflection.
                      </p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">DC Current:</h4>
                      <p className="text-sm text-gray-700">
                        For DC, the field and force are constant, providing straightforward proportionality to current.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-100 p-4 rounded-lg border border-purple-300">
                  <p className="font-semibold text-purple-900 mb-2">Torque Equation:</p>
                  <div className="bg-white p-3 rounded font-mono text-center text-sm">
                    <p>τ = K × I²</p>
                    <p className="mt-2">For AC: τ = K × I²ₘₛ (mean square current)</p>
                  </div>
                  <p className="text-sm text-gray-700 mt-2">
                    The I² relationship means the scale is non-linear and the torque is always positive (unidirectional).
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Construction Tab */}
          <TabsContent value="construction">
            <Card>
              <CardHeader>
                <CardTitle>Construction Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">Two Types of Construction</h3>

                  <div className="space-y-6">
                    {/* Attraction Type */}
                    <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                      <h4 className="font-bold text-lg text-green-900 mb-4">1. Attraction Type</h4>
                      <div className="space-y-3">
                        <div>
                          <p className="font-semibold text-green-800 mb-2">Structure:</p>
                          <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                            <li>Fixed coil creates magnetic field</li>
                            <li>Movable soft iron piece attracted toward coil</li>
                            <li>Deeper immersion = stronger attraction</li>
                            <li>Iron piece moves outward from center</li>
                          </ul>
                        </div>
                        <div>
                          <p className="font-semibold text-green-800 mb-2">Characteristics:</p>
                          <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                            <li>More sensitive at lower currents</li>
                            <li>Better at measuring small currents</li>
                            <li>Crowded scale at lower end</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Repulsion Type */}
                    <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                      <h4 className="font-bold text-lg text-blue-900 mb-4">2. Repulsion Type</h4>
                      <div className="space-y-3">
                        <div>
                          <p className="font-semibold text-blue-800 mb-2">Structure:</p>
                          <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                            <li>Fixed coil surrounded by moving piece</li>
                            <li>Inner iron piece magnetized by coil field</li>
                            <li>Like poles repel each other</li>
                            <li>Moving iron repelled outward</li>
                          </ul>
                        </div>
                        <div>
                          <p className="font-semibold text-blue-800 mb-2">Characteristics:</p>
                          <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                            <li>Better scale expansion at higher end</li>
                            <li>More uniform scale distribution</li>
                            <li>Better for measuring higher currents</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Main Components</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      {
                        title: 'Fixed Coil',
                        desc: 'Carries the current to be measured. Creates main magnetic field. Usually has thick wire for high currents.',
                      },
                      {
                        title: 'Moving Iron Piece',
                        desc: 'Soft iron that magnetizes in the field. Moves to minimize reluctance of magnetic circuit.',
                      },
                      {
                        title: 'Spiral Springs',
                        desc: 'Provide restoring torque and electrical connection. Modified to handle higher currents than PMMC.',
                      },
                      {
                        title: 'Pointer & Scale',
                        desc: 'Pointer attached to movable iron. Non-linear scale due to I² relationship.',
                      },
                      {
                        title: 'Damping System',
                        desc: 'Air friction or eddy current damping. Not as critical as in PMMC due to lower sensitivity.',
                      },
                      {
                        title: 'Mechanical Support',
                        desc: 'Pivot bearings and frame. More robust than PMMC to handle industrial loads.',
                      },
                    ].map((comp, idx) => (
                      <div key={idx} className="bg-gradient-to-r from-green-100 to-green-50 p-3 rounded-lg">
                        <p className="font-semibold text-green-900">{comp.title}</p>
                        <p className="text-sm text-gray-700 mt-1">{comp.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Simplified Diagram - Attraction Type</h3>
                  <div className="bg-white p-6 rounded-lg border border-gray-300 text-center">
                    <svg viewBox="0 0 600 400" className="w-full max-w-2xl mx-auto">
                      {/* Fixed Coil */}
                      <rect x="50" y="100" width="150" height="200" fill="#E8F4F8" stroke="#000" strokeWidth="2" />
                      <circle cx="75" cy="150" r="8" fill="#4A90E2" stroke="#000" strokeWidth="1" />
                      <circle cx="75" cy="170" r="8" fill="#4A90E2" stroke="#000" strokeWidth="1" />
                      <circle cx="75" cy="190" r="8" fill="#4A90E2" stroke="#000" strokeWidth="1" />
                      <circle cx="75" cy="210" r="8" fill="#4A90E2" stroke="#000" strokeWidth="1" />
                      <circle cx="75" cy="230" r="8" fill="#4A90E2" stroke="#000" strokeWidth="1" />
                      <circle cx="75" cy="250" r="8" fill="#4A90E2" stroke="#000" strokeWidth="1" />
                      <text x="127" y="210" fontSize="11" fontWeight="bold">
                        Fixed Coil
                      </text>

                      {/* Fixed Iron Core */}
                      <rect x="220" y="80" width="40" height="240" fill="#C4B5A0" stroke="#000" strokeWidth="2" />
                      <text x="240" y="320" fontSize="10" fontWeight="bold" textAnchor="middle">
                        Fixed Iron
                      </text>

                      {/* Moving Iron Piece */}
                      <rect x="290" y="130" width="60" height="140" fill="#9E8B6F" stroke="#000" strokeWidth="2" />
                      <circle cx="320" cy="200" r="4" fill="#000" />
                      <text x="320" y="330" fontSize="10" fontWeight="bold" textAnchor="middle">
                        Moving Iron
                      </text>

                      {/* Pointer */}
                      <line x1="320" y1="130" x2="320" y2="40" stroke="#000" strokeWidth="2" />
                      <polygon points="320,35 315,50 325,50" fill="#000" />

                      {/* Scale */}
                      <path d="M 280 35 A 40 40 0 0 1 360 35" fill="none" stroke="#000" strokeWidth="2" />

                      {/* Title */}
                      <text x="300" y="390" fontSize="14" fontWeight="bold" textAnchor="middle">
                        Moving Iron Attraction Type
                      </text>
                    </svg>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Working Tab */}
          <TabsContent value="working">
            <Card>
              <CardHeader>
                <CardTitle>Working & Operation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">Step-by-Step Operation</h3>
                  <div className="space-y-3">
                    {[
                      {
                        step: 1,
                        title: 'Current Input',
                        desc: 'Current to be measured flows through the fixed coil.',
                      },
                      {
                        step: 2,
                        title: 'Magnetic Field Creation',
                        desc: 'Current in coil creates non-uniform magnetic field around it.',
                      },
                      {
                        step: 3,
                        title: 'Iron Magnetization',
                        desc: 'Soft iron piece gets magnetized by the external field, becoming a magnet.',
                      },
                      {
                        step: 4,
                        title: 'Force Development',
                        desc: 'Magnetized iron attracted to region of stronger field (coil center in attraction type).',
                      },
                      {
                        step: 5,
                        title: 'Mechanical Movement',
                        desc: 'Iron piece moves, carrying pointer along the scale.',
                      },
                      {
                        step: 6,
                        title: 'Equilibrium Reached',
                        desc: 'Springs provide restoring torque. Pointer stops at position proportional to I².',
                      },
                    ].map((item) => (
                      <div key={item.step} className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                        <div className="flex gap-3">
                          <div className="min-w-fit">
                            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                              {item.step}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold text-green-900">{item.title}</h4>
                            <p className="text-sm text-gray-700">{item.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Alert className="bg-green-50 border-green-300">
                  <AlertTitle className="text-green-900">AC and DC Compatible</AlertTitle>
                  <AlertDescription className="text-green-800">
                    The instrument responds to I² (square of current). For sinusoidal AC: I² = I²ₘₛ (mean square
                    value), giving steady deflection. For DC: I² is constant, also giving steady deflection. This makes
                    it universal!
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Advanced Tab */}
          <TabsContent value="advanced">
            <Card>
              <CardHeader>
                <CardTitle>Torques, Applications & Comparison</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">Torques Analysis</h3>

                  <div className="space-y-4">
                    <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                      <h4 className="font-semibold text-green-900 mb-2">Deflecting Torque (τd)</h4>
                      <div className="bg-white p-2 rounded text-sm font-mono text-center mb-2">
                        τd = K₁ × I²
                      </div>
                      <p className="text-sm text-gray-700">
                        For DC: linear with I². For AC: proportional to Iₘₛ². Always positive, independent of current
                        direction.
                      </p>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                      <h4 className="font-semibold text-blue-900 mb-2">Controlling Torque (τc)</h4>
                      <div className="bg-white p-2 rounded text-sm font-mono text-center mb-2">
                        τc = S × θ (Spring torque)
                      </div>
                      <p className="text-sm text-gray-700">
                        Linear with displacement. Springs are more robust than PMMC to handle higher currents.
                      </p>
                    </div>

                    <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
                      <h4 className="font-semibold text-purple-900 mb-2">Damping Methods</h4>
                      <ul className="text-sm text-gray-700 space-y-1 ml-4">
                        <li>• Air friction damping (common)</li>
                        <li>• Fluid damping (for fast stabilization)</li>
                        <li>• Eddy current damping (less critical than PMMC)</li>
                      </ul>
                    </div>

                    <div className="bg-amber-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-amber-900 mb-2">At Equilibrium:</h4>
                      <div className="text-sm text-gray-700">
                        <div className="bg-white p-2 rounded text-center font-mono">
                          K₁ × I² = S × θ
                        </div>
                        <p className="mt-2">Therefore: θ ∝ I²</p>
                        <p>Scale is non-linear (compressed at zero, spread at full scale)</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Applications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      'AC Ammeters (industrial)',
                      'AC Voltmeters',
                      'DC current measurement',
                      'Power measurement',
                      'Industrial control panels',
                      'Laboratory testing',
                      'Field strength measurement',
                      'Audio level metering',
                    ].map((app, idx) => (
                      <div key={idx} className="bg-gradient-to-r from-green-100 to-green-50 p-3 rounded-lg">
                        <p className="font-semibold text-green-900 text-sm">{app}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Advantages vs Disadvantages</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-green-700 mb-3">✓ Advantages</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Works with both AC and DC</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Can measure high currents (0.5A - 100A+)</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Cheaper than PMMC</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Robust and durable</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Can be used as ammeter or voltmeter</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Industrial standard</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-red-700 mb-3">✗ Disadvantages</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Less accurate than PMMC (1.5-2.5%)</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Non-linear scale (difficult to read precisely)</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Less sensitive (used for large currents)</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Affected by external magnetic fields</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Temperature dependent</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Hysteresis effects in iron</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Comparison: PMMC vs Moving Iron</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="bg-gray-200">
                          <th className="p-2 text-left border">Property</th>
                          <th className="p-2 text-left border">PMMC</th>
                          <th className="p-2 text-left border">Moving Iron</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          ['Current Type', 'DC only', 'AC and DC'],
                          ['Accuracy', '0.5-1%', '1.5-2.5%'],
                          ['Scale', 'Linear', 'Non-linear'],
                          ['Current Range', '1 µA - 100 mA', '0.1A - 100A+'],
                          ['Magnet Type', 'Permanent magnet', 'Electromagnet (coil)'],
                          ['Cost', 'High', 'Lower'],
                          ['Sensitivity', 'Very high', 'Low'],
                          ['External Fields', 'Sensitive', 'Less sensitive'],
                        ].map((row, idx) => (
                          <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="p-2 border font-semibold">{row[0]}</td>
                            <td className="p-2 border">{row[1]}</td>
                            <td className="p-2 border">{row[2]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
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
