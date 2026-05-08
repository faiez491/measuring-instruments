'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

export default function TorquesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3 flex-wrap">
            <Badge className="bg-slate-600">Fundamental Theory</Badge>
            <Badge className="bg-blue-600">All Instruments</Badge>
            <Badge className="bg-purple-600">Mechanics</Badge>
          </div>
          <h1 className="text-4xl font-bold mb-2">Torques in Measuring Instruments</h1>
          <p className="text-xl text-gray-600">
            Deflecting, Controlling, and Damping Torques - Complete Theory & Analysis
          </p>
        </div>

        <Tabs defaultValue="overview" className="mb-8">
          <TabsList className="grid w-full grid-cols-5 mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="deflecting">Deflecting</TabsTrigger>
            <TabsTrigger value="controlling">Controlling</TabsTrigger>
            <TabsTrigger value="damping">Damping</TabsTrigger>
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <Card>
              <CardHeader>
                <CardTitle>Torque Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">What Are Torques in Instruments?</h3>
                  <p className="text-gray-700 leading-relaxed">
                    In any measuring instrument with a moving pointer, there are THREE main torques that interact:
                  </p>
                  <ul className="text-gray-700 mt-3 space-y-2">
                    <li className="flex gap-2">
                      <span className="min-w-fit font-bold">1.</span>
                      <span>Deflecting Torque (τd) - Makes pointer move</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="min-w-fit font-bold">2.</span>
                      <span>Controlling Torque (τc) - Opposes movement, provides restoring force</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="min-w-fit font-bold">3.</span>
                      <span>Damping Torque (τdamp) - Opposes velocity, prevents oscillation</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Torque Balance Equation</h3>
                  <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-slate-500">
                    <p className="font-semibold text-slate-900 mb-3">General Newton's Second Law for Rotation:</p>
                    <div className="bg-white p-3 rounded text-center font-mono text-sm mb-3">
                      <p>τd - τc - τdamp = I × α</p>
                      <p className="text-xs mt-2">Where: I = moment of inertia, α = angular acceleration</p>
                    </div>
                    <p className="text-sm text-gray-700">
                      At steady state (equilibrium): α = 0, so <span className="font-mono">τd = τc + τdamp</span>
                    </p>
                    <p className="text-sm text-gray-700 mt-2">
                      Since damping term diminishes at equilibrium: <span className="font-mono">τd ≈ τc</span>
                    </p>
                  </div>
                </div>

                <Alert className="bg-slate-50 border-slate-300">
                  <AlertTitle className="text-slate-900">Mathematical Behavior</AlertTitle>
                  <AlertDescription className="text-slate-800">
                    The equation of motion is a differential equation that describes how the pointer moves from initial
                    position to final equilibrium position. The three torques determine whether motion is fast, slow,
                    oscillatory, or smooth.
                  </AlertDescription>
                </Alert>

                <div>
                  <h3 className="font-bold text-lg mb-3">Quick Reference: Torque Roles</h3>
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-200">
                        <th className="p-2 text-left border">Torque Type</th>
                        <th className="p-2 text-left border">Direction</th>
                        <th className="p-2 text-left border">Effect</th>
                        <th className="p-2 text-left border">Significance</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-blue-50">
                        <td className="p-2 border font-semibold">Deflecting (τd)</td>
                        <td className="p-2 border">Same as measurement</td>
                        <td className="p-2 border">Causes pointer movement</td>
                        <td className="p-2 border text-xs">Proportional to measured quantity</td>
                      </tr>
                      <tr className="bg-green-50">
                        <td className="p-2 border font-semibold">Controlling (τc)</td>
                        <td className="p-2 border">Opposite to deflection</td>
                        <td className="p-2 border">Returns pointer to zero</td>
                        <td className="p-2 border text-xs">Creates linear scale</td>
                      </tr>
                      <tr className="bg-yellow-50">
                        <td className="p-2 border font-semibold">Damping (τdamp)</td>
                        <td className="p-2 border">Opposite to velocity</td>
                        <td className="p-2 border">Eliminates oscillation</td>
                        <td className="p-2 border text-xs">Stabilizes pointer quickly</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="deflecting">
            <Card>
              <CardHeader>
                <CardTitle>Deflecting Torque (τd)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Definition & Purpose</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Deflecting torque is the active working torque that causes the pointer to move. It's proportional
                    to the quantity being measured (current, voltage, power, etc.). This is the "business end" of the
                    instrument.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Expressions for Different Instruments</h3>
                  <div className="space-y-3">
                    <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                      <h4 className="font-semibold text-blue-900 mb-2">PMMC (DC):</h4>
                      <div className="bg-white p-2 rounded text-center font-mono text-sm mb-2">
                        τd = NBAI
                      </div>
                      <ul className="text-xs text-gray-700 space-y-1">
                        <li>N = number of coil turns</li>
                        <li>B = magnetic flux density (Tesla)</li>
                        <li>A = area of coil (m²)</li>
                        <li>I = current (Amperes)</li>
                      </ul>
                      <p className="text-xs text-gray-700 mt-2">Result: Directly proportional to current I</p>
                    </div>

                    <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                      <h4 className="font-semibold text-green-900 mb-2">Moving Iron (AC):</h4>
                      <div className="bg-white p-2 rounded text-center font-mono text-sm mb-2">
                        τd = K × I²
                      </div>
                      <p className="text-xs text-gray-700 mt-2">
                        Result: Proportional to I² (square of current). Works for both AC and DC.
                      </p>
                    </div>

                    <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
                      <h4 className="font-semibold text-purple-900 mb-2">Wattmeter:</h4>
                      <div className="bg-white p-2 rounded text-center font-mono text-sm mb-2">
                        τd = K × V × I × cos φ
                      </div>
                      <p className="text-xs text-gray-700 mt-2">
                        Result: Proportional to real power. Includes phase angle effect.
                      </p>
                    </div>

                    <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                      <h4 className="font-semibold text-orange-900 mb-2">Power Factor Meter:</h4>
                      <div className="bg-white p-2 rounded text-center font-mono text-sm mb-2">
                        τd = K × V × I × cos φ / (V × I)
                        <br />τd ∝ cos φ
                      </div>
                      <p className="text-xs text-gray-700 mt-2">Result: Directly proportional to cos φ (power factor)</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Deflection Formula</h3>
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <p className="font-semibold text-slate-900 mb-2">From torque balance:</p>
                    <div className="bg-white p-2 rounded text-center font-mono text-sm mb-3">
                      <p>θ = τd / S = (Measured quantity) / S</p>
                    </div>
                    <p className="text-sm text-gray-700">
                      The deflection angle θ is directly proportional to the deflecting torque, and hence to the measured
                      quantity. This is why the scale is calibrated directly in the measured units.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Key Points</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex gap-2">
                      <span className="min-w-fit">•</span>
                      <span>Always acts to move pointer away from zero</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="min-w-fit">•</span>
                      <span>Magnitude is the essence of instrument response</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="min-w-fit">•</span>
                      <span>Determines instrument sensitivity and range</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="min-w-fit">•</span>
                      <span>In practice, we design high τd for sensitive instruments</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="controlling">
            <Card>
              <CardHeader>
                <CardTitle>Controlling Torque (τc)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lang mb-2">Definition & Purpose</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Controlling torque opposes the deflecting torque and provides the restoring force. It's designed
                    to be directly proportional to deflection angle, creating a linear scale. At equilibrium, the
                    controlling torque exactly balances the deflecting torque.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Spring Control Theory</h3>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="font-semibold text-green-900 mb-3">Hooke's Law for Torsion:</p>
                    <div className="bg-white p-3 rounded text-center font-mono text-sm mb-3">
                      <p>τc = S × θ</p>
                      <p className="text-xs mt-2">Where: S = spring stiffness (torque per unit angle)</p>
                      <p className="text-xs">θ = angle of deflection (radians)</p>
                    </div>
                    <p className="text-sm text-gray-700">
                      This linear relationship ensures that scale markings are equally spaced (linear scale), making
                      measurements easy and intuitive.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Implementation Methods</h3>
                  <div className="space-y-3">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">Spiral Springs (Most Common)</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Phosphor bronze or German silver material</li>
                        <li>• Wound in tight spiral around pointer axis</li>
                        <li>• Provide both mechanical support (coil connections) AND torque</li>
                        <li>• Serve as electrical leads simultaneously</li>
                        <li>• Temperature compensation: Often use bimetallic springs</li>
                      </ul>
                    </div>

                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-purple-900 mb-2">Torsion Suspension</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Used in high-precision instruments (galvanometers)</li>
                        <li>• Provides extremely low restoring torque for maximum sensitivity</li>
                        <li>• Requires very careful mechanical design</li>
                      </ul>
                    </div>

                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-900 mb-2">Permanent Magnet</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• In some instruments, magnetic field creates controlling effect</li>
                        <li>• Less common than springs but used in specific designs</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Effect on Scale Linearity</h3>
                  <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-slate-500">
                    <div className="font-bold text-slate-900 mb-2">Linear Scale Example (PMMC):</div>
                    <ul className="text-sm text-gray-700 space-y-2">
                      <li>• τd = NBAI = 0.1 A → τd₁ = 0.1K (units)</li>
                      <li>• τc = S × θ</li>
                      <li>• At equilibrium: 0.1K = S × θ₁ → θ₁ = 0.1K/S</li>
                      <li>• For 0.2 A: θ₂ = 0.2K/S = 2 × θ₁</li>
                      <li>• Result: Double current = double deflection (linear!)</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Non-Linear Scale Example (Moving Iron):</h3>
                  <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                    <ul className="text-sm text-gray-700 space-y-2">
                      <li>• τd = K × I² (proportional to current squared)</li>
                      <li>• τc = S × θ (linear spring)</li>
                      <li>• At equilibrium: K × I² = S × θ → θ ∝ I²</li>
                      <li>• Deflection is non-linear with current</li>
                      <li>• Scale crowded at low values, spread at high values</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Key Points</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex gap-2">
                      <span className="min-w-fit">•</span>
                      <span>MUST be linear with angle for readable scale</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="min-w-fit">•</span>
                      <span>Always opposes deflection (acts like spring)</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="min-w-fit">•</span>
                      <span>Determines full-scale deflection range</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="min-w-fit">•</span>
                      <span>Too stiff = insensitive; too weak = pointer won't stay put</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="damping">
            <Card>
              <CardHeader>
                <CardTitle>Damping Torque (τdamp)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Definition & Purpose</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Damping torque opposes the velocity of pointer movement. It doesn't affect the final equilibrium
                    position, but rather determines how quickly the pointer reaches equilibrium and whether it oscillates
                    around the final value. Think of it as the "shock absorber" of the instrument.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Damping Torque Expression</h3>
                  <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
                    <p className="font-semibold text-purple-900 mb-2">Damping Force/Torque:</p>
                    <div className="bg-white p-3 rounded text-center font-mono text-sm mb-3">
                      <p>τdamp = C × dθ/dt</p>
                      <p className="text-xs mt-2">Where: C = damping coefficient</p>
                      <p className="text-xs">dθ/dt = angular velocity (rad/s)</p>
                    </div>
                    <p className="text-sm text-gray-700">
                      Damping torque is always OPPOSITE to velocity direction and proportional to velocity magnitude.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Types of Damping Methods</h3>
                  <div className="space-y-3">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-3">1. Air Friction Damping</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Pointer moves through air, creating air resistance</li>
                        <li>• Natural damping, requires no special components</li>
                        <li>• Weak damping, may cause oscillation</li>
                        <li>• Used in: Classical analog meters, cheap instruments</li>
                      </ul>
                    </div>

                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-900 mb-3">2. Eddy Current Damping (Most Common)</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Moving conductor (aluminum frame/disc) moves in permanent magnetic field</li>
                        <li>• Induced eddy currents create opposing magnetic field (Lenz's law)</li>
                        <li>• Damping force proportional to velocity (ideal behavior)</li>
                        <li>• Used in: PMMC, moving iron meters, energy meters</li>
                        <li>• Formula: τdamp = B²A²v/(R) where v = velocity, R = resistance</li>
                      </ul>
                    </div>

                    <div className="bg-orange-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-orange-900 mb-3">3. Fluid Damping</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Pointer moves through viscous fluid (air, oil)</li>
                        <li>• Viscous drag provides damping (Stokes drag)</li>
                        <li>• Very effective for quick response</li>
                        <li>• Used in: Digital meters (shock absorbers)</li>
                      </ul>
                    </div>

                    <div className="bg-red-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-red-900 mb-3">4. Electronic Damping</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Digital signal processing creates virtual damping</li>
                        <li>• Algorithms smooth and filter reading</li>
                        <li>• Used in: Modern digital instruments</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Effects of Damping Levels</h3>
                  <div className="space-y-3">
                    <div className="bg-red-50 p-3 rounded-lg text-sm">
                      <p className="font-semibold text-red-900">Over-damped (C too high):</p>
                      <p className="text-gray-700 mt-1">Very slow response, pointer creeps slowly to final value. Sluggish!</p>
                    </div>
                    <div className="bg-yellow-50 p-3 rounded-lg text-sm">
                      <p className="font-semibold text-yellow-900">Critical damping (C optimal):</p>
                      <p className="text-gray-700 mt-1">Pointer reaches final value without oscillation, in shortest time. Ideal!</p>
                    </div>
                    <div className="bg-red-50 p-3 rounded-lg text-sm">
                      <p className="font-semibold text-red-900">Under-damped (C too low):</p>
                      <p className="text-gray-700 mt-1">Pointer overshoots, oscillates around final value before settling. Unstable!</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Equation of Motion with Damping</h3>
                  <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-slate-500">
                    <p className="font-semibold text-slate-900 mb-2">Complete Differential Equation:</p>
                    <div className="bg-white p-3 rounded text-center font-mono text-sm mb-3">
                      <p>I(d²θ/dt²) + C(dθ/dt) + G×θ = τd</p>
                      <p className="text-xs mt-2">I = moment of inertia, C = damping coefficient, G = spring stiffness</p>
                    </div>
                    <p className="text-sm text-gray-700 mt-2">
                      This is a 2nd-order differential equation. Solution depends on damping level (overdamped,
                      critically damped, or underdamped).
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Key Points</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex gap-2">
                      <span className="min-w-fit">•</span>
                      <span>Does NOT affect final equilibrium position</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="min-w-fit">•</span>
                      <span>Only affects how quickly pointer reaches equilibrium</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="min-w-fit">•</span>
                      <span>Critical damping is ideal for most instruments</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="min-w-fit">•</span>
                      <span>Eddy current damping is self-adjusting (naturally critical)</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analysis">
            <Card>
              <CardHeader>
                <CardTitle>Complete Analysis & Comparison</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3">Torque Summary Table</h3>
                  <table className="w-full text-sm border-collapse mb-4">
                    <thead>
                      <tr className="bg-slate-200">
                        <th className="p-2 text-left border">Aspect</th>
                        <th className="p-2 text-left border">Deflecting (τd)</th>
                        <th className="p-2 text-left border">Controlling (τc)</th>
                        <th className="p-2 text-left border">Damping (τdamp)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-blue-50">
                        <td className="p-2 border font-semibold">Origin</td>
                        <td className="p-2 border text-xs">Magnetic force on current-carrying conductor</td>
                        <td className="p-2 border text-xs">Spring stiffness (Hooke's law)</td>
                        <td className="p-2 border text-xs">Eddy currents or viscous drag</td>
                      </tr>
                      <tr className="bg-green-50">
                        <td className="p-2 border font-semibold">Direction</td>
                        <td className="p-2 border text-xs">Causes deflection (away from zero)</td>
                        <td className="p-2 border text-xs">Opposes deflection (toward zero)</td>
                        <td className="p-2 border text-xs">Opposes velocity (always)</td>
                      </tr>
                      <tr className="bg-yellow-50">
                        <td className="p-2 border font-semibold">Dependence</td>
                        <td className="p-2 border text-xs">On measured quantity (I, V, etc.)</td>
                        <td className="p-2 border text-xs">On displacement angle θ</td>
                        <td className="p-2 border text-xs">On velocity dθ/dt</td>
                      </tr>
                      <tr className="bg-purple-50">
                        <td className="p-2 border font-semibold">Effect on Final Reading</td>
                        <td className="p-2 border text-xs">Determines reading value</td>
                        <td className="p-2 border text-xs">Determines reading value</td>
                        <td className="p-2 border text-xs">No effect on final value</td>
                      </tr>
                      <tr className="bg-orange-50">
                        <td className="p-2 border font-semibold">Effect on Response Time</td>
                        <td className="p-2 border text-xs">More = faster response potential</td>
                        <td className="p-2 border text-xs">Smaller = more sensitive</td>
                        <td className="p-2 border text-xs">Optimal = fastest settling</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Dynamic Response Comparison</h3>
                  <div className="space-y-3">
                    <div className="bg-red-50 p-4 rounded-lg">
                      <p className="font-semibold text-red-900 mb-2">Scenario 1: Strong τd, Weak Spring</p>
                      <p className="text-sm text-gray-700">
                        Low sensitivity instruments (high current range). Pointer moves easily but for large deflections.
                      </p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="font-semibold text-green-900 mb-2">Scenario 2: Weak τd, Strong Spring</p>
                      <p className="text-sm text-gray-700">
                        High sensitivity instruments (low current range). Small currents cause full-scale deflection. But
                        need good damping to prevent trembling.
                      </p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="font-semibold text-blue-900 mb-2">Scenario 3: Critical Damping</p>
                      <p className="text-sm text-gray-700">
                        Pointer quickly settles without overshoot. Most comfortable to observe. Slightly underdamped is
                        preferred practically.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Scale Linearity Determination</h3>
                  <p className="text-gray-700 mb-3">
                    The shape of the scale (linear, square-law, logarithmic, etc.) is determined by the relationship
                    between τd and the measured quantity:
                  </p>
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-200">
                        <th className="p-2 text-left border">Instrument</th>
                        <th className="p-2 text-left border">τd Relation</th>
                        <th className="p-2 text-left border">Scale Type</th>
                        <th className="p-2 text-left border">Example Reading</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['PMMC', 'τd ∝ I', 'Linear', '0-1-2-3-4-5 evenly spaced'],
                        ['Moving Iron', 'τd ∝ I²', 'Square-law', 'Crowded at left, spread at right'],
                        ['Wattmeter', 'τd ∝ V×I×cos φ', 'Linear (in power)', '0-100-200-300 W'],
                        ['Log Instrument', 'τd ∝ log(I)', 'Logarithmic', 'Larger spacing at high end'],
                      ].map((row, idx) => (
                        <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                          <td className="p-2 border font-semibold text-xs">{row[0]}</td>
                          <td className="p-2 border text-xs">{row[1]}</td>
                          <td className="p-2 border text-xs">{row[2]}</td>
                          <td className="p-2 border text-xs">{row[3]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-3">Design Optimization</h3>
                  <div className="space-y-3">
                    <div className="bg-gradient-to-r from-blue-100 to-blue-50 p-3 rounded-lg">
                      <p className="font-semibold text-blue-900 text-sm">High Sensitivity Design</p>
                      <p className="text-xs text-gray-700 mt-1">
                        Maximize τd/S ratio = larger deflection per unit current. Minimize S (weak spring). Requires good
                        damping!
                      </p>
                    </div>
                    <div className="bg-gradient-to-r from-green-100 to-green-50 p-3 rounded-lg">
                      <p className="font-semibold text-green-900 text-sm">Fast Response Design</p>
                      <p className="text-xs text-gray-700 mt-1">
                        Reduce moment of inertia (smaller, lighter pointer). Increase damping (more eddy current loops).
                        Optimize ratio C/√(I×G).
                      </p>
                    </div>
                    <div className="bg-gradient-to-r from-yellow-100 to-yellow-50 p-3 rounded-lg">
                      <p className="font-semibold text-yellow-900 text-sm">High Accuracy Design</p>
                      <p className="text-xs text-gray-700 mt-1">
                        Linear relationship τd ∝ measured quantity. Precise spring constant. Minimize hysteresis. Careful
                        calibration.
                      </p>
                    </div>
                  </div>
                </div>

                <Alert className="bg-slate-50 border-slate-300">
                  <AlertTitle className="text-slate-900">Engineering Trade-offs</AlertTitle>
                  <AlertDescription className="text-slate-800">
                    Every instrument design involves trade-offs. High sensitivity means weaker springs (easier to damage).
                    Fast response needs more damping (slower pointer). High accuracy requires expensive components. Good
                    engineering balances these factors based on intended use.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
