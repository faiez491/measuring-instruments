'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

export default function FrequencyMeterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3 flex-wrap">
            <Badge className="bg-cyan-600">AC Measurement</Badge>
            <Badge className="bg-blue-600">Hertz (Hz)</Badge>
            <Badge className="bg-green-600">Period Detection</Badge>
          </div>
          <h1 className="text-4xl font-bold mb-2">Frequency Meter</h1>
          <p className="text-xl text-gray-600">
            Measures frequency of AC signals in cycles per second (Hertz)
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
                  <h3 className="font-bold text-lg mb-2">What is a Frequency Meter?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    A frequency meter is an instrument that measures the frequency of an AC signal - the number of complete
                    oscillations (cycles) the signal completes in one second. Frequency is measured in Hertz (Hz). Standard
                    power frequencies are 50 Hz (Europe, Asia) or 60 Hz (Americas).
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-2">Key Characteristics</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Measurement:</span>
                      <span>Frequency in Hz (cycles per second)</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Range:</span>
                      <span>Typically 45-55 Hz or 55-65 Hz for power, higher for signals</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Type:</span>
                      <span>Dynamometer type, vibrating reed type, digital, or phase comparison</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Accuracy:</span>
                      <span>0.1-0.5 Hz typical for power frequency meters</span>
                    </li>
                  </ul>
                </div>

                <Alert className="bg-cyan-50 border-cyan-300">
                  <AlertTitle className="text-cyan-900">Grid Frequency Stability</AlertTitle>
                  <AlertDescription className="text-cyan-800">
                    Grid frequency is tightly controlled (typically within ±0.2 Hz). Frequency deviations indicate
                    imbalance between generation and consumption. System operators continuously monitor grid frequency.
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
                  <h3 className="font-bold text-lg mb-3">Frequency Relationships</h3>
                  <div className="space-y-3">
                    <div className="bg-cyan-50 p-4 rounded-lg">
                      <p className="font-semibold text-cyan-900 mb-2">Basic Definitions:</p>
                      <div className="bg-white p-3 rounded text-center font-mono text-sm space-y-2">
                        <p>Frequency (f) = 1 / Period (T)</p>
                        <p className="text-xs">f = cycles per second (Hz)</p>
                        <p className="text-xs">T = time for one complete cycle (seconds)</p>
                      </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="font-semibold text-blue-900 mb-2">Standard Power Frequencies:</p>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• 50 Hz (Europe, Asia, Africa, Australia) - Period = 20 ms</li>
                        <li>• 60 Hz (North America, Japan) - Period = 16.67 ms</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Types of Frequency Meters</h3>
                  <div className="space-y-2">
                    <div className="bg-green-50 p-3 rounded-lg text-sm">
                      <p className="font-semibold text-green-900">Vibrating Reed Type:</p>
                      <p className="text-gray-700 mt-1">
                        Uses tuned reeds at different frequencies. Only the reed at AC frequency vibrates visibly.
                      </p>
                    </div>
                    <div className="bg-yellow-50 p-3 rounded-lg text-sm">
                      <p className="font-semibold text-yellow-900">Dynamometer Type:</p>
                      <p className="text-gray-700 mt-1">
                        Similar to power factor meter. Coil arrangement responds differently to different frequencies.
                      </p>
                    </div>
                    <div className="bg-orange-50 p-3 rounded-lg text-sm">
                      <p className="font-semibold text-orange-900">Digital/Electronic Type:</p>
                      <p className="text-gray-700 mt-1">
                        Counts signal cycles over fixed time period. Displays frequency digitally on LCD/LED.
                      </p>
                    </div>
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
                  <h3 className="font-bold text-lg mb-3">Vibrating Reed Type (Most Common in Power Systems)</h3>
                  <div className="bg-cyan-50 p-4 rounded-lg">
                    <div className="space-y-3">
                      <div>
                        <p className="font-semibold text-cyan-900 mb-2">Components:</p>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex gap-2">
                            <span className="min-w-fit">•</span>
                            <span>
                              <span className="font-semibold">Electromagnet:</span> Magnetized at AC frequency
                            </span>
                          </li>
                          <li className="flex gap-2">
                            <span className="min-w-fit">•</span>
                            <span>
                              <span className="font-semibold">Tuned Reeds:</span> Series of metal reeds, each tuned to specific
                              frequency (e.g., 48, 49, 50, 51, 52 Hz)
                            </span>
                          </li>
                          <li className="flex gap-2">
                            <span className="min-w-fit">•</span>
                            <span>
                              <span className="font-semibold">Resonance Principle:</span> Reed vibrates when electromagnet
                              frequency matches reed resonant frequency
                            </span>
                          </li>
                          <li className="flex gap-2">
                            <span className="min-w-fit">•</span>
                            <span>
                              <span className="font-semibold">Visual Indicator:</span> Vibrating reed stands out visually,
                              others appear still
                            </span>
                          </li>
                        </ul>
                      </div>

                      <div>
                        <p className="font-semibold text-cyan-900 mb-2">Operating Principle:</p>
                        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                          <li>AC current through electromagnet creates alternating magnetic field</li>
                          <li>Magnetic field oscillates at AC frequency</li>
                          <li>Each reed has natural resonant frequency based on stiffness and mass</li>
                          <li>When electromagnet frequency matches reed freq., resonance occurs</li>
                          <li>Only that reed vibrates with large amplitude - easily visible</li>
                          <li>Observer reads the label of vibrating reed to get frequency</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Dynamometer Type</h3>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li>• Fixed and movable coils like in other dynamometers</li>
                      <li>• Voltage-to-frequency transformation circuit</li>
                      <li>• Pointer deflection proportional to frequency</li>
                      <li>• Scale directly shows frequency (e.g., 45-55 Hz)</li>
                    </ul>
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
                  <h3 className="font-bold text-lg mb-3">Vibrating Reed Type Operation</h3>
                  <div className="space-y-3">
                    {[
                      {
                        step: 1,
                        title: 'AC Input',
                        desc: 'AC signal at unknown frequency is applied to the instrument.',
                      },
                      {
                        step: 2,
                        title: 'Electromagnet Activation',
                        desc: 'Signal energizes electromagnet, creating alternating magnetic field at signal frequency.',
                      },
                      {
                        step: 3,
                        title: 'Reed Excitation',
                        desc: 'All reeds experience the oscillating field, but only resonate at their natural frequency.',
                      },
                      {
                        step: 4,
                        title: 'Resonance',
                        desc: 'Reed tuned to input frequency experiences maximum amplitude vibration.',
                      },
                      {
                        step: 5,
                        title: 'Visual Observation',
                        desc: 'Only the resonant reed appears to vibrate (other reeds are damped). User visually identifies it.',
                      },
                      {
                        step: 6,
                        title: 'Frequency Reading',
                        desc: 'The label on the vibrating reed indicates the frequency of the input signal.',
                      },
                    ].map((item) => (
                      <div key={item.step} className="bg-cyan-50 p-4 rounded-lg border-l-4 border-cyan-500">
                        <div className="flex gap-3">
                          <div className="min-w-fit">
                            <div className="w-8 h-8 bg-cyan-600 text-white rounded-full flex items-center justify-center font-bold">
                              {item.step}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold text-cyan-900">{item.title}</h4>
                            <p className="text-sm text-gray-700">{item.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg border border-purple-300">
                  <p className="font-semibold text-purple-900 mb-2">Reed Resonance:</p>
                  <p className="text-sm text-gray-700">
                    Each reed's natural frequency depends on its length, mass, and material properties. By manufacturing
                    reeds with precise dimensions, designers can create specific resonant frequencies. This is purely
                    mechanical resonance - no electronics needed!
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
                  <h3 className="font-bold text-lg mb-3">Power System Frequency Management</h3>
                  <div className="space-y-3">
                    <div className="bg-red-50 p-4 rounded-lg">
                      <p className="font-semibold text-red-900 mb-2">Frequency Deviation Effects:</p>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• &lt;49.5 Hz: Excessive load, risk of blackouts</li>
                        <li>• 49.5-50.5 Hz: Normal range (50 Hz system)</li>
                        <li>• &gt;50.5 Hz: Insufficient load, generator damage risk</li>
                        <li>• Rapid changes indicate instability</li>
                      </ul>
                    </div>

                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="font-semibold text-green-900 mb-2">Frequency Regulation Methods:</p>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Automatic Generator Control (AGC) adjusts generation</li>
                        <li>• Load shedding if frequency drops too low</li>
                        <li>• Demand response programs manage consumption</li>
                        <li>• Reserves spinning for rapid response</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Applications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      'Power grid monitoring',
                      'Generator control rooms',
                      'Synchronization systems',
                      'Signal analysis laboratory',
                      'Industrial power quality',
                      'Equipment timing verification',
                      'Oscillator frequency checking',
                      'AC power system maintenance',
                    ].map((app, idx) => (
                      <div key={idx} className="bg-cyan-100 p-3 rounded-lg">
                        <p className="font-semibold text-cyan-900 text-sm">{app}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Types Comparison</h3>
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-cyan-200">
                        <th className="p-2 text-left border">Property</th>
                        <th className="p-2 text-left border">Vibrating Reed</th>
                        <th className="p-2 text-left border">Dynamometer</th>
                        <th className="p-2 text-left border">Digital</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Principle', 'Mechanical resonance', 'Electromagnetic coil', 'Electronic counting'],
                        ['Accuracy', 'High (±0.1 Hz)', 'Medium (±0.5 Hz)', 'Very High (±0.01 Hz)'],
                        ['Range', 'Narrow (typical ±5 Hz)', 'Medium range', 'Wide range'],
                        ['Cost', 'Low', 'Medium', 'Lower now (common)'],
                        ['Maintenance', 'Minimal', 'Moderate', 'Minimal'],
                        ['Response', 'Instant visual', 'Pointer deflection', 'Digital display'],
                      ].map((row, idx) => (
                        <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-cyan-50'}>
                          <td className="p-2 border font-semibold">{row[0]}</td>
                          <td className="p-2 border text-xs">{row[1]}</td>
                          <td className="p-2 border text-xs">{row[2]}</td>
                          <td className="p-2 border text-xs">{row[3]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Advantages & Disadvantages</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-green-700 mb-3">✓ Advantages</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Simple, no calibration needed (mechanical)</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>No power supply required</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Instant visual readout (vibrating reed)</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Highly reliable</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-red-700 mb-3">✗ Disadvantages</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Requires human observation (subjective)</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Limited frequency range (reeds fixed)</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Difficult for precisely intermediate frequencies</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Physical vibrations can affect accuracy</span>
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
