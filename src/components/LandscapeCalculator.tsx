import React, { useState, useMemo } from 'react';
import type { CalculatorInputs, BudgetLevel, Currency } from '../types/calculator';
import { calculatePlans } from '../utils/calculatorUtils';
import { Input } from './ui/Input';
import { Toggle } from './ui/Toggle';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { PlanCard } from './PlanCard';
import { 
  MdOutlineGridOn, 
  MdPool, 
  MdChair, 
  MdLocalBar, 
  MdLocalPizza, 
  MdOutdoorGrill, 
  MdKitchen, 
  MdDeck, 
  MdPark, 
  MdLightbulb, 
  MdGrass,
  MdCalculate,
  MdRefresh,
  MdBolt,
  MdAspectRatio,
  MdCheck
} from 'react-icons/md';

const BUDGET_OPTIONS = [
  { value: 'budget', label: 'Budget', description: 'Cost-effective materials and essential features' },
  { value: 'standard', label: 'Standard', description: 'Good quality materials with enhanced features' },
  { value: 'premium', label: 'Premium', description: 'Premium materials and luxury features' },
  { value: 'ultra-luxury', label: 'Ultra Luxury', description: 'Ultra-premium materials and exclusive features' }
];

export const LandscapeCalculator: React.FC = () => {
  const [currency, setCurrency] = useState<Currency>('AED');
  const [showResults, setShowResults] = useState(false);
  
  const [inputs, setInputs] = useState<CalculatorInputs>({
    sizeM2: 100,
    tiles: false,
    pool: false,
    builtInSeating: false,
    bar: false,
    pizzaOven: false,
    builtInGrill: false,
    fridge: false,
    pergola: false,
    trees: false,
    lighting: false,
    artificialGrass: false,
    budget: 'standard'
  });

  const plans = useMemo(() => {
    return calculatePlans(inputs);
  }, [inputs]);

  const updateInput = <K extends keyof CalculatorInputs>(
    key: K,
    value: CalculatorInputs[K]
  ) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  const handleCalculate = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    setInputs({
      sizeM2: 100,
      tiles: false,
      pool: false,
      builtInSeating: false,
      bar: false,
      pizzaOven: false,
      builtInGrill: false,
      fridge: false,
      pergola: false,
      trees: false,
      lighting: false,
      artificialGrass: false,
      budget: 'standard'
    });
    setShowResults(false);
  };

  const featureIcons = {
    tiles: <MdOutlineGridOn className="w-5 h-5" />,
    pool: <MdPool className="w-5 h-5" />,
    seating: <MdChair className="w-5 h-5" />,
    bar: <MdLocalBar className="w-5 h-5" />,
    oven: <MdLocalPizza className="w-5 h-5" />,
    grill: <MdOutdoorGrill className="w-5 h-5" />,
    fridge: <MdKitchen className="w-5 h-5" />,
    pergola: <MdDeck className="w-5 h-5" />,
    trees: <MdPark className="w-5 h-5" />,
    lighting: <MdLightbulb className="w-5 h-5" />,
    grass: <MdGrass className="w-5 h-5" />
  };

  return (
    <div className="min-h-screen gradient-bg">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Landscape Cost Calculator
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get accurate pricing estimates for your dream landscape project with flexible payment plans
          </p>
          
          <div className="flex items-center justify-center mt-6">
            <span className="text-sm font-medium text-gray-700 mr-3">Currency:</span>
            <div className="flex bg-white rounded-lg p-1 shadow-sm border border-gray-200">
              <button
                onClick={() => setCurrency('AED')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currency === 'AED' 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                AED (د.إ)
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currency === 'USD' 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                USD ($)
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <Card title="Project Details" className="sticky top-8">
              <div className="space-y-6">
                <Input
                  label="Project Size"
                  type="number"
                  value={inputs.sizeM2}
                  onChange={(value) => updateInput('sizeM2', Number(value))}
                  min={10}
                  max={10000}
                  suffix="m²"
                  required
                  icon={<MdAspectRatio className="w-5 h-5 text-gray-400" />}
                />

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Budget Level <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-1 gap-3">
                    {BUDGET_OPTIONS.map((option) => (
                      <div
                        key={option.value}
                        className={`p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                          inputs.budget === option.value
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => updateInput('budget', option.value as BudgetLevel)}
                      >
                        <div className="flex items-center">
                          <input
                            type="radio"
                            checked={inputs.budget === option.value}
                            onChange={() => updateInput('budget', option.value as BudgetLevel)}
                            className="w-4 h-4 text-blue-600 mr-3"
                          />
                          <div>
                            <div className="font-medium text-gray-900">{option.label}</div>
                            <div className="text-xs text-gray-600">{option.description}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-gray-700">Features & Amenities</h3>
                  
                  <div className="grid grid-cols-1 gap-3">
                    <Toggle
                      label="Premium Tiles"
                      checked={inputs.tiles}
                      onChange={(checked) => updateInput('tiles', checked)}
                      icon={featureIcons.tiles}
                      description="High-quality ceramic or stone tiles"
                    />
                    
                    <Toggle
                      label="Swimming Pool"
                      checked={inputs.pool}
                      onChange={(checked) => updateInput('pool', checked)}
                      icon={featureIcons.pool}
                      description="Custom swimming pool installation"
                    />
                    
                    <Toggle
                      label="Built-in Seating"
                      checked={inputs.builtInSeating}
                      onChange={(checked) => updateInput('builtInSeating', checked)}
                      icon={featureIcons.seating}
                      description="Integrated bench and seating areas"
                    />
                    
                    <Toggle
                      label="Outdoor Bar"
                      checked={inputs.bar}
                      onChange={(checked) => updateInput('bar', checked)}
                      icon={featureIcons.bar}
                      description="Complete outdoor bar setup"
                    />
                    
                    <Toggle
                      label="Pizza Oven"
                      checked={inputs.pizzaOven}
                      onChange={(checked) => updateInput('pizzaOven', checked)}
                      icon={featureIcons.oven}
                      description="Wood-fired pizza oven"
                    />
                    
                    <Toggle
                      label="Built-in Grill"
                      checked={inputs.builtInGrill}
                      onChange={(checked) => updateInput('builtInGrill', checked)}
                      icon={featureIcons.grill}
                      description="Professional outdoor grill station"
                    />
                    
                    <Toggle
                      label="Outdoor Fridge"
                      checked={inputs.fridge}
                      onChange={(checked) => updateInput('fridge', checked)}
                      icon={featureIcons.fridge}
                      description="Weather-resistant outdoor refrigerator"
                    />
                    
                    <Toggle
                      label="Pergola"
                      checked={inputs.pergola}
                      onChange={(checked) => updateInput('pergola', checked)}
                      icon={featureIcons.pergola}
                      description="Wooden or metal pergola structure"
                    />
                    
                    <Toggle
                      label="Landscaping Trees"
                      checked={inputs.trees}
                      onChange={(checked) => updateInput('trees', checked)}
                      icon={featureIcons.trees}
                      description="Professional tree planting and landscaping"
                    />
                    
                    <Toggle
                      label="Outdoor Lighting"
                      checked={inputs.lighting}
                      onChange={(checked) => updateInput('lighting', checked)}
                      icon={featureIcons.lighting}
                      description="LED landscape and accent lighting"
                    />
                    
                    <Toggle
                      label="Artificial Grass"
                      checked={inputs.artificialGrass}
                      onChange={(checked) => updateInput('artificialGrass', checked)}
                      icon={featureIcons.grass}
                      description="Premium synthetic grass installation"
                    />
                  </div>
                </div>

                <div className="flex space-x-3 pt-6">
                  <Button
                    onClick={handleCalculate}
                    className="flex-1"
                    icon={<MdCalculate className="w-4 h-4" />}
                  >
                    Calculate Plans
                  </Button>
                  
                  <Button
                    variant="secondary"
                    onClick={handleReset}
                    icon={<MdRefresh className="w-4 h-4" />}
                  >
                    Reset
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-2">
            {showResults ? (
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    Your Payment Plans
                  </h2>
                  <p className="text-gray-600">
                    Choose the plan that works best for your budget and timeline
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {plans.map((plan) => (
                    <PlanCard
                      key={plan.tenure}
                      plan={plan}
                      currency={currency}
                      isPopular={false}
                    />
                  ))}
                </div>

                <Card className="mt-8">
                  <div className="text-center">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      What's Included in Your Project
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                      <div className="flex items-center justify-center">
                        <MdCheck className="w-5 h-5 text-green-500 mr-2" />
                        Design Consultation
                      </div>
                      <div className="flex items-center justify-center">
                        <MdCheck className="w-5 h-5 text-green-500 mr-2" />
                        Material & Labor
                      </div>
                      <div className="flex items-center justify-center">
                        <MdCheck className="w-5 h-5 text-green-500 mr-2" />
                        Project Management
                      </div>
                      <div className="flex items-center justify-center">
                        <MdCheck className="w-5 h-5 text-green-500 mr-2" />
                        Quality Guarantee
                      </div>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <p className="text-sm text-gray-500">
                        * All prices are estimates and may vary based on site conditions, material availability, and specific requirements. 
                        Final pricing will be confirmed after site inspection and detailed consultation.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            ) : (
              <div className="flex items-center justify-center h-96">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                    <MdCalculate className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-medium text-gray-900 mb-2">
                    Ready to Calculate Your Dream Landscape?
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Fill out the project details on the left and click "Calculate Plans" to see your personalized pricing options.
                  </p>
                  <Button
                    onClick={handleCalculate}
                    size="lg"
                    icon={<MdBolt className="w-5 h-5" />}
                  >
                    Get Started
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};