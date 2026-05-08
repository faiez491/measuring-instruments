'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

export default function MaxDemandIndicatorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3 flex-wrap">
            <Badge className="bg-indigo-600">Peak Power Tracking</Badge>
            <Badge className="bg-red-600">Billing Related</Badge>
            <Badge className="bg-orange-600">kW</Badge>
          </div>
          <h1 className="text-4xl font-bold mb-2">Maximum Demand Indicator</h1>
          <p className="text-xl text-gray-600">
            Records the peak power demand during specific time intervals for industrial customers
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
                  <h3 className="font-bold text-lg mb-2">What is Maximum Demand Indicator?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    A maximum demand indicator (MDI) is a recording instrument that tracks and stores the peak power
                    (highest demand) consumed during specific billing periods, typically 15 or 30 minutes intervals. It's
                    primarily used for industrial, commercial, and large consumers where demand charges are significant.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-2">Key Characteristics</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Measurement:</span>
                      <span>Peak power (kW) in fixed time intervals</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Interval:</span>
                      <span>Typically 15 or 30 minutes (programmable)</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Recording:</span>
                      <span>Mechanical pointer or digital memory</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-semibold min-w-fit">Reset:</span>
                      <span>Manual after billing period (mechanical) or automatic (digital)</span>
                    </li>
                  </ul>
                </div>

                <Alert className="bg-indigo-50 border-indigo-300">
                  <AlertTitle className="text-indigo-900">Demand Charging</AlertTitle>
                  <AlertDescription className="text-indigo-800">
                    Many utilities charge industrial customers based on both energy consumption (kWh) and peak demand
                    (kW). The MDI records peak demand for billing purposes, encouraging customers to level their load.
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
                  <h3 className="font-bold text-lg mb-3">Demand Measurement Concept</h3>
                  <div className="space-y-3">
                    <div className="bg-indigo-50 p-4 rounded-lg">
                      <p className="font-semibold text-indigo-900 mb-2">Power vs Demand:</p>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>
                          <span className="font-semibold">Instantaneous Power:</span> P(t) = V(t) × I(t) - varies
                          continuously
                        </li>
                        <li>
                          <span className="font-semibold">Average Power (Demand):</span> P_avg = ∫ P(t) dt / Interval
                        </li>
                        <li>
                          <span className="font-semibold">Peak Demand:</span> Maximum value of average power in billing
                          period
                        </li>
                      </ul>
                    </div>

                    <div className="bg-orange-50 p-4 rounded-lg">
                      <p className="font-semibold text-orange-900 mb-2">Billing Impact Example:</p>
                      <p className="text-sm text-gray-700 mb-2">
                        If customer uses 10,000 kWh in a month with 15-min intervals:
                      </p>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Energy charge: 10,000 kWh × $0.10 = $1,000</li>
                        <li>• If peak demand is 500 kW: 500 kW × $10 × 1/month = $5,000</li>
                        <li>• Total: $6,000 (50% of bill from demand charges!)</li>
                      </ul>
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
                  <h3 className="font-bold text-lg mb-3">Mechanical Maximum Demand Meter</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      {
                        title: 'Power Input Circuit',
                        desc: 'Connected like wattmeter (V and I coils) to measure instantaneous power.',
                      },
                      {
                        title: 'Demand Integrator (Mechanical)',
                        desc: 'Gearbox and clutch mechanism that accumulates power over time interval.',
                      },
                      {
                        title: 'Peak Recording Pointer',
                        desc: 'Records highest pointer position reached during time interval. Does not go backward.',
                      },
                      {
                        title: 'Reset Mechanism',
                        desc: 'Manual mechanical lever or clock-driven mechanism to reset pointer at period end.',
                      },
                      {
                        title: 'Time Interval Control',
                        desc: 'Clock mechanism or electronic timer sets demand measurement interval (15 or 30 min).',
                      },
                      {
                        title: 'Calibrated Scale',
                        desc: 'Shows power in kW, typically 0-400 kW or 0-1000 kW depending on customer size.',
                      },
                    ].map((comp, idx) => (
                      <div key={idx} className="bg-indigo-50 p-3 rounded-lg border border-indigo-200">
                        <p className="font-semibold text-indigo-900">{comp.title}</p>
                        <p className="text-sm text-gray-700 mt-1">{comp.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Digital Maximum Demand Meter</h3>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex gap-2">
                        <span className="min-w-fit">•</span>
                        <span>
                          <span className="font-semibold">Processor:</span> Continuously samples V and I
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="min-w-fit">•</span>
                        <span>
                          <span className="font-semibold">Calculation:</span> Computes average power for each interval
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="min-w-fit">•</span>
                        <span>
                          <span className="font-semibold">Memory:</span> Stores maximum demand value for current and previous
                          periods
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="min-w-fit">•</span>
                        <span>
                          <span className="font-semibold">Display:</span> LCD shows current demand, peak demand, and historical data
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="min-w-fit">•</span>
                        <span>
                          <span className="font-semibold">Clock:</span> Built-in real-time clock for automatic interval reset
                        </span>
                      </li>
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
                  <h3 className="font-bold text-lg mb-3">Mechanical MDI Operation</h3>
                  <div className="space-y-3">
                    {[
                      {
                        step: 1,
                        title: 'Continuous Measurement',
                        desc: 'Wattmeter section continuously measures instantaneous power.',
                      },
                      {
                        step: 2,
                        title: 'Interval Averaging',
                        desc: 'Integrator mechanism averages power over fixed time interval (e.g., 15 minutes).',
                      },
                      {
                        step: 3,
                        title: 'Pointer Movement',
                        desc: 'Moving pointer reflects average power for current interval.',
                      },
                      {
                        step: 4,
                        title: 'Peak Tracking',
                        desc: 'Mechanical clutch allows peak recording pointer to follow main pointer upward only.',
                      },
                      {
                        step: 5,
                        title: 'Peak Holding',
                        desc: 'Peak pointer holds at highest position reached during interval. Cannot go backward.',
                      },
                      {
                        step: 6,
                        title: 'Period Reset',
                        desc: 'At interval end (usually on hour or half-hour), both pointers reset for new period.',
                      },
                    ].map((item) => (
                      <div key={item.step} className="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500">
                        <div className="flex gap-3">
                          <div className="min-w-fit">
                            <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">
                              {item.step}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold text-indigo-900">{item.title}</h4>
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
                <CardTitle>Applications & Advanced Topics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">Demand Management Strategies</h3>
                  <div className="space-y-3">
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="font-semibold text-green-900 mb-2">Load Leveling Benefits:</p>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Reduces peak demand charges significantly</li>
                        <li>• Spreads consumption throughout day</li>
                        <li>• Example: Increase demand from 500 kW to 400 kW average saves $10k/month</li>
                        <li>• Data center scheduling, production planning, HVAC optimization</li>
                      </ul>
                    </div>

                    <div className="bg-red-50 p-4 rounded-lg">
                      <p className="font-semibold text-red-900 mb-2">Penalties for High Demand:</p>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Utility imposes high $/kW rates for peak demand</li>
                        <li>• Single high-demand episode during billing month affects entire bill</li>
                        <li>• Encourages investment in demand response systems</li>
                        <li>• Time-of-use pricing increases rates during peak hours</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Applications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      'Industrial facility monitoring',
                      'Commercial building billing',
                      'Data center load management',
                      'Manufacturing plants',
                      'Utility demand response programs',
                      'Energy optimization analysis',
                      'Peak shaving systems',
                      'Battery storage planning',
                    ].map((app, idx) => (
                      <div key={idx} className="bg-indigo-100 p-3 rounded-lg">
                        <p className="font-semibold text-indigo-900 text-sm">{app}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Mechanical vs Digital MDI</h3>
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-indigo-200">
                        <th className="p-2 text-left border">Feature</th>
                        <th className="p-2 text-left border">Mechanical</th>
                        <th className="p-2 text-left border">Digital</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Reading', 'Manual pointer observation', 'LCD display, remote readout'],
                        ['Data Storage', 'None (pointer resets)', 'Multiple periods recorded in memory'],
                        ['Accuracy', '1-2%', '0.1-0.5%'],
                        ['Cost', 'Low', 'Higher initial cost'],
                        ['Manual Reset', 'Required monthly', 'Automatic'],
                        ['Remote Monitoring', 'Not possible', 'Possible with communication'],
                      ].map((row, idx) => (
                        <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-indigo-50'}>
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
                      <h4 className="font-semibold text-green-700 mb-3">✓ Advantages</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Accurate demand tracking for billing</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Encourages load leveling</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Helps identify peak usage patterns</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Data for energy management decisions</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-red-700 mb-3">✗ Disadvantages</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Single spike can affect entire month's bill</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Complex to optimize without real-time data</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>Manual reading errors possible (mechanical)</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-red-600">✗</span>
                          <span>No real-time feedback to users</span>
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
