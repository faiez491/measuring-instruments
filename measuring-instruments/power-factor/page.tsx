'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

export default function PowerFactorMeterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3 flex-wrap">
            <Badge className="bg-pink-600">AC Measurement</Badge>
            <Badge className="bg-red-600">cos φ</Badge>
            <Badge className="bg-blue-600">Phase Angle</Badge>
          </div>
          <h1 className="text-4xl font-bold mb-2">Power Factor Meter</h1>
          <p className="text-xl text-gray-600">
            Measures power factor (cos φ) - ratio of real power to apparent power in AC circuits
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
                  <h3 className="font-bold text-lg mb-2">What is Power Factor?</h3>
                  <p className="text-gray-700 leading-relaxed mb-3">
                    Power factor is the ratio of real power (P) to apparent power (S) in an AC circuit. It's
                    mathematically defined as cos φ, where φ is the phase angle between voltage and current. A power
                    factor meter directly displays this value.
                  </p>
                  <div className="bg-pink-50 p-3 rounded-lg">
                    <div className="text-center font-mono text-sm">
                      Power Factor = cos φ = Real Power / Apparent Power
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-2">Key Characteristics</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Range:</span>
                      <span>0 to 1 (or -1 to +1 for leading/lagging)</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Measurement:</span>
                      <span>Phase angle between voltage and current (in degrees or radians)</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Scale:</span>
                      <span>Usually 0-1 scale or 0-100% scale</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Type:</span>
                      <span>Dynamometer type or electrostatic type</span>
                    </li>
                  </ul>
                </div>

                <Alert className="bg-pink-50 border-pink-300">
                  <AlertTitle className="text-pink-900">Industrial Importance</AlertTitle>
                  <AlertDescription className="text-pink-800">
                    Power factor is crucial in industrial settings. Low power factor (excessive reactive power) increases
                    utility costs and requires larger conductors. Many utilities penalize customers with low PF.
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
                  <h3 className="font-bold text-lg mb-3">Power Factor Relationships</h3>
                  <div className="space-y-3">
                    <div className="bg-pink-50 p-4 rounded-lg">
                      <p className="font-semibold text-pink-900 mb-2">Real Power (Active Power):</p>
                      <div className="bg-white p-2 rounded text-center font-mono text-sm">
                        P = V × I × cos φ (Watts)
                      </div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="font-semibold text-blue-900 mb-2">Reactive Power:</p>
                      <div className="bg-white p-2 rounded text-center font-mono text-sm">
                        Q = V × I × sin φ (VAR - Volt-Ampere-Reactive)
                      </div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="font-semibold text-green-900 mb-2">Apparent Power:</p>
                      <div className="bg-white p-2 rounded text-center font-mono text-sm">
                        S = V × I (VA - Volt-Amperes)
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 bg-purple-50 p-4 rounded-lg border border-purple-300">
                    <p className="font-semibold text-purple-900 mb-2">Power Factor Definition:</p>
                    <div className="bg-white p-3 rounded text-center font-mono text-sm space-y-2">
                      <p>cos φ = P / S = cos φ (where φ is phase angle)</p>
                      <p>cos φ = P / √(P² + Q²)</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Phase Angle Interpretation</h3>
                  <div className="space-y-2">
                    <div className="bg-yellow-50 p-3 rounded-lg text-sm">
                      <p className="font-semibold text-yellow-900">φ = 0° → PF = 1 (Unity)</p>
                      <p className="text-gray-700 mt-1">V and I in phase. Pure resistive load. Ideal condition.</p>
                    </div>
                    <div className="bg-orange-50 p-3 rounded-lg text-sm">
                      <p className="font-semibold text-orange-900">φ &gt; 0° → PF &lt; 1 (Lagging)</p>
                      <p className="text-gray-700 mt-1">I lags V. Inductive load (motors, inductors). Most common.</p>
                    </div>
                    <div className="bg-blue-50 p-3 rounded-lg text-sm">
                      <p className="font-semibold text-blue-900">φ &lt; 0° → PF &lt; 1 (Leading)</p>
                      <p className="text-gray-700 mt-1">I leads V. Capacitive load (capacitors). Less common.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-pink-100 p-4 rounded-lg border border-pink-300">
                  <p className="font-semibold text-pink-900 mb-2">Power Triangle:</p>
                  <p className="text-sm text-gray-700">
                    In AC circuits, apparent power S is the hypotenuse, with real power P (horizontal) and reactive
                    power Q (vertical). Power factor is the cosine of the angle between P and S.
                  </p>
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
                  <h3 className="font-bold text-lg mb-3">Two Main Types</h3>

                  <div className="space-y-4">
                    <div className="bg-pink-50 p-4 rounded-lg border-l-4 border-pink-500">
                      <h4 className="font-bold text-lg text-pink-900 mb-3">1. Dynamometer Type</h4>
                      <div className="space-y-2 text-sm text-gray-700">
                        <p>
                          <span className="font-semibold">Construction:</span> Two fixed coils (V and I coils) and a moving coil
                        </p>
                        <p>
                          <span className="font-semibold">Principle:</span> Torque proportional to V×I×cos φ and V×I×sin φ
                        </p>
                        <p>
                          <span className="font-semibold">Reading:</span> Pointer position indicates cos φ</p>
                        <p>
                          <span className="font-semibold">Advantage:</span> Accurate, AC only, widely used</p>
                      </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                      <h4 className="font-bold text-lg text-blue-900 mb-3">2. Electrostatic Type</h4>
                      <div className="space-y-2 text-sm text-gray-700">
                        <p>
                          <span className="font-semibold">Construction:</span> Multiple sets of fixed and moving plates
                        </p>
                        <p>
                          <span className="font-semibold">Principle:</span> Electrostatic forces create rotation proportional to cos φ
                        </p>
                        <p>
                          <span className="font-semibold">Reading:</span> Mechanical scale or digital display</p>
                        <p>
                          <span className="font-semibold">Advantage:</span> Very sensitive, low power consumption</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Key Components</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      {
                        title: 'Voltage Sensing Coil',
                        desc: 'Connected in parallel with load to sense supply voltage. High impedance.',
                      },
                      {
                        title: 'Current Sensing Coil',
                        desc: 'Connected in series with load to sense current. Low impedance.',
                      },
                      {
                        title: 'Moving System',
                        desc: 'Pointer, needle, or rotary element that indicates PF value.',
                      },
                      {
                        title: 'Calibrated Scale',
                        desc: 'Shows PF from 0 to 1, often with lagging/leading indication.',
                      },
                      {
                        title: 'Control Spring',
                        desc: 'Provides restoring torque for pointer stabilization.',
                      },
                      {
                        title: 'Damping System',
                        desc: 'Air friction or eddy current damping for smooth reading.',
                      },
                    ].map((comp, idx) => (
                      <div key={idx} className="bg-pink-50 p-3 rounded-lg border border-pink-200">
                        <p className="font-semibold text-pink-900">{comp.title}</p>
                        <p className="text-sm text-gray-700 mt-1">{comp.desc}</p>
                      </div>
                    ))}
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
                  <h3 className="font-bold text-lg mb-3">Operation Steps</h3>
                  <div className="space-y-3">
                    {[
                      {
                        step: 1,
                        title: 'Voltage Measurement',
                        desc: 'Voltage coil connected across load, senses supply voltage.',
                      },
                      {
                        step: 2,
                        title: 'Current Measurement',
                        desc: 'Current coil in series with load, measures load current.',
                      },
                      {
                        step: 3,
                        title: 'Phase Angle Detection',
                        desc: 'Both coils experience field effects that depend on phase angle between V and I.',
                      },
                      {
                        step: 4,
                        title: 'Torque Development',
                        desc: 'Resulting torque on moving element is proportional to cos φ.',
                      },
                      {
                        step: 5,
                        title: 'Pointer Deflection',
                        desc: 'Moving element rotates, pointer settles at position indicating PF value.',
                      },
                      {
                        step: 6,
                        title: 'Direct PF Reading',
                        desc: 'Scale directly shows power factor from 0 to 1 (or percentage).',
                      },
                    ].map((item) => (
                      <div key={item.step} className="bg-pink-50 p-4 rounded-lg border-l-4 border-pink-500">
                        <div className="flex gap-3">
                          <div className="min-w-fit">
                            <div className="w-8 h-8 bg-pink-600 text-white rounded-full flex items-center justify-center font-bold">
                              {item.step}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold text-pink-900">{item.title}</h4>
                            <p className="text-sm text-gray-700">{item.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Alert className="bg-pink-50 border-pink-300">
                  <AlertTitle className="text-pink-900">Phase Information</AlertTitle>
                  <AlertDescription className="text-pink-800">
                    Some power factor meters also indicate whether the PF is leading or lagging, helping identify whether
                    the load is capacitive or inductive in nature.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="advanced">
            <Card>
              <CardHeader>
                <CardTitle>Advanced Applications & Interpretation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">Industrial Significance</h3>
                  <div className="space-y-3">
                    <div className="bg-red-50 p-4 rounded-lg">
                      <p className="font-semibold text-red-900 mb-2">Low PF Problems (PF &lt; 0.95):</p>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Excessive reactive power flowing through lines</li>
                        <li>• Higher voltage drop and power losses</li>
                        <li>• Utility surcharges or penalties in many areas</li>
                        <li>• Requires larger cable/transformer sizing</li>
                        <li>• Wasted generating capacity</li>
                      </ul>
                    </div>

                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="font-semibold text-green-900 mb-2">PF Improvement Techniques:</p>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Install capacitor banks to provide leading VAR</li>
                        <li>• Upgrade equipment to more efficient motors</li>
                        <li>• Reduce induction motor no-load operation</li>
                        <li>• Synchronous condensers in large industrial facilities</li>
                        <li>• Active power factor correction (AFC) devices</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Typical PF Values</h3>
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-pink-200">
                        <th className="p-2 text-left border">Load Type</th>
                        <th className="p-2 text-left border">Typical PF</th>
                        <th className="p-2 text-left border">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Pure Resistance', '1.0 (Unity)', 'Ideal - all real power'],
                        ['Incandescent Lamps', '0.95-1.0', 'Nearly resistive'],
                        ['Resistive Heating', '1.0', 'Pure real power'],
                        ['Fluorescent Lamps', '0.50-0.60', 'Significant reactive power'],
                        ['Induction Motors (50% load)', '0.70-0.80', 'Lagging (underloaded)'],
                        ['Induction Motors (75% load)', '0.80-0.90', 'Lagging (better loaded)'],
                        ['Induction Motors (Full load)', '0.90-0.95', 'Lagging (optimal)'],
                        ['Synchronous Motors', 'Can be >1', 'Can be leading or lagging'],
                      ].map((row, idx) => (
                        <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-pink-50'}>
                          <td className="p-2 border font-semibold">{row[0]}</td>
                          <td className="p-2 border">{row[1]}</td>
                          <td className="p-2 border text-xs">{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Applications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      'Electrical power audits',
                      'Industrial facility monitoring',
                      'Energy efficiency assessment',
                      'Utility compliance checking',
                      'Capacitor bank tuning',
                      'Motor performance evaluation',
                      'Power quality assessment',
                      'Billing verification',
                    ].map((app, idx) => (
                      <div key={idx} className="bg-pink-100 p-3 rounded-lg">
                        <p className="font-semibold text-pink-900 text-sm">{app}</p>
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
                          <span>Direct PF measurement without calculation</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Immediate indication of load characteristics</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Compact, single instrument</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>No complex calculations needed</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-red-700 mb-3">✗ Disadvantages</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>AC only (most types)</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Non-linear scale harder to read</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Affected by harmonic distortion</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Requires proper connection (polarity)</span>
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
