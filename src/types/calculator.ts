export interface CalculatorInputs {
  sizeM2: number;
  tiles: boolean;
  pool: boolean;
  builtInSeating: boolean;
  bar: boolean;
  pizzaOven: boolean;
  builtInGrill: boolean;
  fridge: boolean;
  pergola: boolean;
  trees: boolean;
  lighting: boolean;
  artificialGrass: boolean;
  budget: BudgetLevel;
}

export type BudgetLevel = 'budget' | 'standard' | 'premium' | 'ultra-luxury';

export interface PlanConfig {
  tenure: 3 | 6 | 12;
  markupPercentage: number;
  downpaymentPercentage: number;
  moveInPercentage: number;
}

export interface CalculatedPlan {
  tenure: 3 | 6 | 12;
  totalCost: number;
  downpayment: number;
  moveInPayment: number;
  installmentAmount: number;
  installmentCount: number;
}

export type Currency = 'AED' | 'USD';

export interface CurrencyRates {
  AED_TO_USD: number;
  USD_TO_AED: number;
}

export interface FeatureCosts {
  basePerM2: number;
  tiles: number;
  pool: number;
  builtInSeating: number;
  bar: number;
  pizzaOven: number;
  builtInGrill: number;
  fridge: number;
  pergola: number;
  trees: number;
  lighting: number;
  artificialGrass: number;
}

export type CostType = 'per-unit' | 'binary';

export interface FeatureConfig {
  costType: CostType;
  areaPercentage: number;
  costs: {
    budget: number;
    standard: number;
    premium: number;
    'ultra-luxury': number;
  };
}

export interface FeatureConfigs {
  tiles: FeatureConfig;
  pool: FeatureConfig;
  builtInSeating: FeatureConfig;
  bar: FeatureConfig;
  pizzaOven: FeatureConfig;
  builtInGrill: FeatureConfig;
  fridge: FeatureConfig;
  pergola: FeatureConfig;
  trees: FeatureConfig;
  lighting: FeatureConfig;
  artificialGrass: FeatureConfig;
}