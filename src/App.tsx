import { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { ProfileResults } from './components/ProfileResults'
import { calculateProfiles, CalculatorInputs } from './lib/calculator-logic'
import { Calculator, Hammer, Printer, Trash2, Layout as WindowIcon } from 'lucide-react'
import { Toaster, toast } from 'sonner'

function App() {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    width: 1500,
    height: 1200,
    panels: 2,
    type: 'window'
  })

  const results = useMemo(() => calculateProfiles(inputs), [inputs])

  const handleInputChange = (field: keyof CalculatorInputs, value: string | number) => {
    setInputs(prev => ({
      ...prev,
      [field]: typeof value === 'string' && !isNaN(Number(value)) ? Number(value) : value
    }))
  }

  const handleReset = () => {
    setInputs({
      width: 1500,
      height: 1200,
      panels: 2,
      type: 'window'
    })
    toast.success('Calculator reset to defaults')
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20 print:bg-white print:pb-0">
      <Toaster position="top-right" />
      
      {/* Hero Header */}
      <div className="relative h-64 md:h-80 w-full overflow-hidden print:hidden">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/05b6418a-a240-43f8-9598-f929f963d7fd/hero-image-1fcb793a-1782220130473.webp" 
          alt="Aluminum Profiles" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex flex-col justify-end p-6 md:p-12">
          <div className="max-w-6xl mx-auto w-full">
            <h1 className="text-3xl md:text-5xl font-bold text-white flex items-center gap-3">
              <Calculator className="w-8 h-8 md:w-12 md:h-12 text-primary-foreground" />
              AluCalc Pro
            </h1>
            <p className="text-slate-200 mt-2 max-w-lg text-sm md:text-base">
              Professional aluminum profile cutting calculator for sliding doors and windows. Precise deductions, instant results.
            </p>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 -mt-10 relative z-10 print:mt-0 print:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Input Section */}
          <div className="lg:col-span-4 space-y-6 print:hidden">
            <Card className="shadow-xl border-primary/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hammer className="w-5 h-5 text-primary" />
                  Specifications
                </CardTitle>
                <CardDescription>Enter the outer frame dimensions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="type">System Type</Label>
                  <Select 
                    value={inputs.type} 
                    onValueChange={(v) => handleInputChange('type', v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="window">Sliding Window</SelectItem>
                      <SelectItem value="door">Sliding Door</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="width">Width (mm)</Label>
                    <Input 
                      id="width" 
                      type="number" 
                      value={inputs.width} 
                      onChange={(e) => handleInputChange('width', e.target.value)}
                      placeholder="1500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="height">Height (mm)</Label>
                    <Input 
                      id="height" 
                      type="number" 
                      value={inputs.height} 
                      onChange={(e) => handleInputChange('height', e.target.value)}
                      placeholder="1200"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="panels">Number of Panels</Label>
                  <Select 
                    value={inputs.panels.toString()} 
                    onValueChange={(v) => handleInputChange('panels', parseInt(v))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select panels" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Panel (Fixed/Slider)</SelectItem>
                      <SelectItem value="2">2 Panels (XO / OX)</SelectItem>
                      <SelectItem value="3">3 Panels (XOO / OOX)</SelectItem>
                      <SelectItem value="4">4 Panels (OXXO)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="pt-4 flex gap-2">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={handleReset}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                  <Button 
                    className="flex-1"
                    onClick={handlePrint}
                  >
                    <Printer className="w-4 h-4 mr-2" />
                    Print List
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <WindowIcon className="w-4 h-4" />
                  Quick Info
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-xs space-y-1.5 text-muted-foreground">
                  <li>• Dimensions are outer-to-outer frame.</li>
                  <li>• Standard overlap of 30mm applied.</li>
                  <li>• Glass clearance: 5mm.</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-8">
            <div className="print:block hidden mb-8 text-center border-b pb-6">
              <h1 className="text-2xl font-bold">Aluminum Profile Cutting List</h1>
              <p className="text-muted-foreground">Project Specification Summary</p>
              <div className="grid grid-cols-4 gap-4 mt-4 text-sm font-medium">
                <div className="p-2 bg-slate-100 rounded">Type: {inputs.type.toUpperCase()}</div>
                <div className="p-2 bg-slate-100 rounded">Width: {inputs.width}mm</div>
                <div className="p-2 bg-slate-100 rounded">Height: {inputs.height}mm</div>
                <div className="p-2 bg-slate-100 rounded">Panels: {inputs.panels}</div>
              </div>
            </div>
            
            <ProfileResults results={results} />
          </div>
        </div>
      </main>

      <footer className="mt-20 py-10 border-t bg-white print:hidden">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} AluCalc Pro. Engineered for precision.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
