'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

export default function CROPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3 flex-wrap">
            <Badge className="bg-teal-600">Electronics Laboratory</Badge>
            <Badge className="bg-green-600">Waveform Analysis</Badge>
            <Badge className="bg-blue-600">Vacuum Tube</Badge>
          </div>
          <h1 className="text-4xl font-bold mb-2">CRO (Cathode Ray Oscilloscope)</h1>
          <p className="text-xl text-gray-600">
            Visualizes and analyzes electrical waveforms in real-time. Most versatile test instrument.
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
                  <h3 className="font-bold text-lg mb-2">What is a Cathode Ray Oscilloscope (CRO)?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    A Cathode Ray Oscilloscope (CRO) is a versatile electronic test instrument that displays waveforms
                    and analyzes electrical signals. It uses a cathode ray tube (CRT) to create a visual plot of voltage
                    vs. time, allowing engineers and technicians to visualize signal behavior, measure amplitude,
                    frequency, phase relationships, and distortion.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-2">Key Characteristics</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Display:</span>
                      <span>CRT screen showing voltage vs. time plot</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Bandwidth:</span>
                      <span>10 MHz to GHz+ (depending on model)</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Time Base:</span>
                      <span>Horizontal sweep from μs to seconds per division</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Sensitivity:</span>
                      <span>mV to hundreds of volts per division</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Channels:</span>
                      <span>Typically 1, 2, or 4 channels for simultaneous viewing</span>
                    </li>
                  </ul>
                </div>

                <Alert className="bg-teal-50 border-teal-300">
                  <AlertTitle className="text-teal-900">Essential Lab Instrument</AlertTitle>
                  <AlertDescription className="text-teal-800">
                    The oscilloscope is considered the "eyes" of electronics. It's used everywhere: from university labs
                    to professional repair shops to research facilities. Modern digital oscilloscopes complement or replace
                    analog CRTs, but the principles remain the same.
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
                  <h3 className="font-bold text-lg mb-3">Electron Beam Deflection</h3>
                  <p className="text-gray-700 mb-3">
                    The CRO operates on the principle of electron beam deflection in electric and magnetic fields.
                  </p>
                  <div className="space-y-3">
                    <div className="bg-teal-50 p-4 rounded-lg">
                      <p className="font-semibold text-teal-900 mb-2">Basic Principle:</p>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Electrons emitted from heated cathode (thermionic emission)</li>
                        <li>• Accelerated by high positive voltage toward anode</li>
                        <li>• Formed into narrow beam by accelerating anodes and focusing lens</li>
                        <li>• Beam strikes phosphor-coated screen, creating bright spot</li>
                      </ul>
                    </div>

                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="font-semibold text-green-900 mb-2">Deflection Mechanism:</p>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Horizontal deflection: Controlled by input signal (voltage to measure)</li>
                        <li>• Vertical deflection: Controlled by time base (sweep circuit)</li>
                        <li>• Deflection plates create electric field that bends electron path</li>
                        <li>• Spot position on screen = (signal voltage, time) coordinates</li>
                      </ul>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="font-semibold text-blue-900 mb-2">Deflection Equation:</p>
                      <div className="bg-white p-2 rounded text-center font-mono text-sm">
                        <p>Deflection = (V_deflection × L × l) / (2 × d × V_acceleration)</p>
                        <p className="text-xs mt-2">Where: V = voltage, L = length, l = plate separation, d = distance to screen</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Screen Display</h3>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="font-semibold text-purple-900 mb-2">Phosphor Screen:</p>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Phosphor coating emits light (photoluminescence) when struck by electrons</li>
                      <li>• Creates bright spot at beam impact point</li>
                      <li>• Persistence (afterglow): Image remains briefly after electrons pass</li>
                      <li>• Different phosphors have different colors and persistence times</li>
                      <li>• P31: Green phosphor, medium persistence (common)</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="construction">
            <Card>
              <CardHeader>
                <CardTitle>Construction & Main Sections</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">Block Diagram: Main Components</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {[
                      {
                        title: 'Cathode Ray Tube (CRT)',
                        desc: 'Vacuum tube with electron gun, deflection plates, and phosphor screen',
                      },
                      {
                        title: 'High Voltage Power Supply',
                        desc: 'Generates 1000-3000V for electron acceleration. Contains transformer, rectifier.',
                      },
                      {
                        title: 'Input Amplifier',
                        desc: 'Amplifies weak input signals (mV range) to deflection plate voltage. Attenuators for range.',
                      },
                      {
                        title: 'Time Base (Sweep) Circuit',
                        desc: 'Generates sawtooth waveform for horizontal deflection. Creates time axis on display.',
                      },
                      {
                        title: 'Trigger Circuit',
                        desc: 'Synchronizes sweep start with signal pattern. Ensures stable, repeating display.',
                      },
                      {
                        title: 'Focus & Intensity Controls',
                        desc: 'Focus: Sharpness of beam spot. Intensity: Brightness of trace.',
                      },
                    ].map((comp, idx) => (
                      <div key={idx} className="bg-teal-50 p-3 rounded-lg border border-teal-200">
                        <p className="font-semibold text-teal-900">{comp.title}</p>
                        <p className="text-sm text-gray-700 mt-1">{comp.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Cathode Ray Tube (CRT) Details</h3>
                  <div className="bg-teal-50 p-4 rounded-lg">
                    <div className="space-y-3">
                      <div>
                        <p className="font-semibold text-teal-900 mb-2">Electron Gun Section:</p>
                        <ul className="text-sm text-gray-700 space-y-1">
                          <li>• <span className="font-semibold">Heater:</span> Heats cathode to cause thermionic emission</li>
                          <li>• <span className="font-semibold">Cathode (K):</span> Source of electrons</li>
                          <li>• <span className="font-semibold">Anode (A):</span> Accelerates electrons (positive voltage)</li>
                          <li>• <span className="font-semibold">Focusing lens:</span> Electromagnet for beam convergence</li>
                        </ul>
                      </div>

                      <div>
                        <p className="font-semibold text-teal-900 mb-2">Deflection System:</p>
                        <ul className="text-sm text-gray-700 space-y-1">
                          <li>• <span className="font-semibold">Y-deflection plates:</span> Input signal applied here (vertical)</li>
                          <li>• <span className="font-semibold">X-deflection plates:</span> Time base applied here (horizontal)</li>
                          <li>• Plates arranged perpendicular to beam path</li>
                        </ul>
                      </div>

                      <div>
                        <p className="font-semibold text-teal-900 mb-2">Screen:</p>
                        <ul className="text-sm text-gray-700 space-y-1">
                          <li>• Flat glass plate with phosphor coating</li>
                          <li>• Grid pattern (graticule) - typically 10cm × 10cm with 1cm divisions</li>
                          <li>• Each division = calibrated voltage and time (set by controls)</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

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
                        title: 'Thermionic Emission',
                        desc: 'Heated cathode emits electrons (hot cathode effect). Creates electron cloud.',
                      },
                      {
                        step: 2,
                        title: 'Acceleration',
                        desc: 'Anode (positive voltage) attracts and accelerates electrons into narrow beam.',
                      },
                      {
                        step: 3,
                        title: 'Focusing',
                        desc: 'Focusing lens (electromagnet) converges beam into sharp spot.',
                      },
                      {
                        step: 4,
                        title: 'Y-Deflection',
                        desc: 'Input signal applied to Y-plates. Beam deflects vertically proportional to signal voltage.',
                      },
                      {
                        step: 5,
                        title: 'X-Deflection (Sweep)',
                        desc: 'Sawtooth signal from time base applied to X-plates. Beam sweeps left-to-right repeatedly.',
                      },
                      {
                        step: 6,
                        title: 'Screen Display',
                        desc: 'Beam strikes phosphor screen, creating bright spot. Combined motion traces input waveform.',
                      },
                    ].map((item) => (
                      <div key={item.step} className="bg-teal-50 p-4 rounded-lg border-l-4 border-teal-500">
                        <div className="flex gap-3">
                          <div className="min-w-fit">
                            <div className="w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold">
                              {item.step}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold text-teal-900">{item.title}</h4>
                            <p className="text-sm text-gray-700">{item.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg border border-purple-300">
                  <h3 className="font-bold text-purple-900 mb-2">Example: Sine Wave Display</h3>
                  <p className="text-sm text-gray-700">
                    When a sine wave is applied to Y-input at same frequency as time base trigger:
                  </p>
                  <ul className="text-sm text-gray-700 space-y-1 mt-2 ml-4">
                    <li>• X-position: Increases linearly with time (horizontal scan)</li>
                    <li>• Y-position: Follows input signal (oscillates)</li>
                    <li>• Result: Screen shows waveform frozen in place</li>
                    <li>• Can measure peak voltage, frequency, phase, and distortion</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="advanced">
            <Card>
              <CardHeader>
                <CardTitle>Advanced Features & Applications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">CRO Controls & Their Functions</h3>
                  <div className="space-y-2">
                    {[
                      {
                        control: 'Volts/Division (Y-gain)',
                        function: 'Sets vertical scale. Typical: 0.1 mV to 100 V per division',
                      },
                      {
                        control: 'Time/Division (X-timebase)',
                        function: 'Sets horizontal scale. Typical: 0.1 μs to 1 s per division',
                      },
                      {
                        control: 'Focus Control',
                        function: 'Adjusts beam focus for sharpest image',
                      },
                      {
                        control: 'Intensity Control',
                        function: 'Adjusts brightness of trace. Too bright = permanent screen damage',
                      },
                      {
                        control: 'Trigger Mode',
                        function: 'Internal, external, AC, DC - synchronizes sweep with waveform',
                      },
                      {
                        control: 'Trigger Level',
                        function: 'Voltage threshold where sweep initiates. Stabilizes display',
                      },
                    ].map((item, idx) => (
                      <div key={idx} className="bg-gradient-to-r from-teal-100 to-teal-50 p-3 rounded-lg">
                        <p className="font-semibold text-teal-900">{item.control}</p>
                        <p className="text-sm text-gray-700 mt-1">{item.function}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Measurements You Can Make</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      {
                        measurement: 'Peak Voltage',
                        method: 'Measure highest point from center line. V = divisions × V/div setting',
                      },
                      {
                        measurement: 'Peak-to-Peak Voltage',
                        method: 'Distance between peak and trough. V_pp = divisions × V/div',
                      },
                      {
                        measurement: 'Frequency',
                        method: 'Count cycles in time window. f = cycles / (time/div × total divisions)',
                      },
                      {
                        measurement: 'Period',
                        method: 'Time for one complete cycle. T = time/div × divisions per cycle',
                      },
                      {
                        measurement: 'Phase Difference',
                        method: 'Dual channel: Compare time shift between signals. φ = (time shift / period) × 360°',
                      },
                      {
                        measurement: 'Rise Time',
                        method: 'Time for signal to go from 10% to 90% of final value',
                      },
                    ].map((item, idx) => (
                      <div key={idx} className="bg-teal-50 p-3 rounded-lg border border-teal-200">
                        <p className="font-semibold text-teal-900 text-sm">{item.measurement}</p>
                        <p className="text-xs text-gray-700 mt-1">{item.method}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Applications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      'Waveform analysis',
                      'Signal measurement',
                      'Circuit troubleshooting',
                      'Frequency measurement',
                      'Phase relationship checking',
                      'Noise and distortion analysis',
                      'Power supply testing',
                      'Signal integrity testing',
                    ].map((app, idx) => (
                      <div key={idx} className="bg-teal-100 p-3 rounded-lg">
                        <p className="font-semibold text-teal-900 text-sm">{app}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Analog vs Digital Oscilloscopes</h3>
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-teal-200">
                        <th className="p-2 text-left border">Feature</th>
                        <th className="p-2 text-left border">Analog (CRT)</th>
                        <th className="p-2 text-left border">Digital (DSO)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Display', 'CRT phosphor screen', 'Digital LCD/TFT'],
                        ['Real-time Speed', 'Continuous', 'Limited by sample rate'],
                        ['Storage', 'Only phosphor persistence', 'Digital memory for replay'],
                        ['Cost', 'Lower', 'Higher'],
                        ['Portability', 'Heavy', 'Compact, portable'],
                        ['Display Quality', 'Bright, flicker-free', 'High resolution possible'],
                      ].map((row, idx) => (
                        <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-teal-50'}>
                          <td className="p-2 border font-semibold">{row[0]}</td>
                          <td className="p-2 border text-xs">{row[1]}</td>
                          <td className="p-2 border text-xs">{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Advantages & Disadvantages</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-green-700 mb-3">✓ Advantages (Analog CRO)</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Continuous trace, no sampling effects</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Cheap and simple</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Good for high-frequency signals</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Real-time interaction</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-red-700 mb-3">✗ Disadvantages (Analog CRO)</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>CRT tube wear and eventual failure</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>No data storage (waveform lost on exit)</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Heavy, power-consuming</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Manual measurements only</span>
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
