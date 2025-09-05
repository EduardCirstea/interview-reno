import type {
  CalculatorInputs,
  PlanConfig,
  CalculatedPlan,
  FeatureConfigs,
  Currency,
  CurrencyRates
} from '../types/calculator';

export const PLAN_CONFIGS: PlanConfig[] = [
  { tenure: 3, markupPercentage: 5, downpaymentPercentage: 30, moveInPercentage: 10 },
  { tenure: 6, markupPercentage: 10, downpaymentPercentage: 25, moveInPercentage: 10 },
  { tenure: 12, markupPercentage: 15, downpaymentPercentage: 10, moveInPercentage: 10 }
];

export const FEATURE_CONFIGS: FeatureConfigs = {
  tiles: {
    costType: 'per-unit',
    areaPercentage: 30,
    costs: {
      budget: 200,
      standard: 300,
      premium: 450,
      'ultra-luxury': 675
    }
  },
  pool: {
    costType: 'per-unit',
    areaPercentage: 10,
    costs: {
      budget: 3500,
      standard: 5250,
      premium: 7875,
      'ultra-luxury': 11813
    }
  },
  builtInSeating: {
    costType: 'per-unit',
    areaPercentage: 15,
    costs: {
      budget: 400,
      standard: 600,
      premium: 900,
      'ultra-luxury': 1350
    }
  },
  bar: {
    costType: 'per-unit',
    areaPercentage: 10,
    costs: {
      budget: 400,
      standard: 600,
      premium: 900,
      'ultra-luxury': 1350
    }
  },
  pizzaOven: {
    costType: 'binary',
    areaPercentage: 100,
    costs: {
      budget: 6000,
      standard: 9000,
      premium: 13500,
      'ultra-luxury': 20250
    }
  },
  builtInGrill: {
    costType: 'binary',
    areaPercentage: 100,
    costs: {
      budget: 5000,
      standard: 7500,
      premium: 11250,
      'ultra-luxury': 16875
    }
  },
  fridge: {
    costType: 'binary',
    areaPercentage: 100,
    costs: {
      budget: 1500,
      standard: 2250,
      premium: 3375,
      'ultra-luxury': 5063
    }
  },
  pergola: {
    costType: 'per-unit',
    areaPercentage: 15,
    costs: {
      budget: 500,
      standard: 750,
      premium: 1125,
      'ultra-luxury': 1687.5
    }
  },
  trees: {
    costType: 'per-unit',
    areaPercentage: 25,
    costs: {
      budget: 130,
      standard: 195,
      premium: 293,
      'ultra-luxury': 439
    }
  },
  lighting: {
    costType: 'per-unit',
    areaPercentage: 100,
    costs: {
      budget: 30,
      standard: 45,
      premium: 68,
      'ultra-luxury': 101
    }
  },
  artificialGrass: {
    costType: 'per-unit',
    areaPercentage: 100,
    costs: {
      budget: 30,
      standard: 75,
      premium: 113,
      'ultra-luxury': 169
    }
  }
};

export const BUFFER_PERCENTAGE = 10;

export const CURRENCY_RATES: CurrencyRates = {
  AED_TO_USD: 0.272,
  USD_TO_AED: 3.673
};

export function calculateBaseCost(inputs: CalculatorInputs): number {
  let totalCost = 0;
  
  const features = [
    { key: 'tiles', selected: inputs.tiles },
    { key: 'pool', selected: inputs.pool },
    { key: 'builtInSeating', selected: inputs.builtInSeating },
    { key: 'bar', selected: inputs.bar },
    { key: 'pizzaOven', selected: inputs.pizzaOven },
    { key: 'builtInGrill', selected: inputs.builtInGrill },
    { key: 'fridge', selected: inputs.fridge },
    { key: 'pergola', selected: inputs.pergola },
    { key: 'trees', selected: inputs.trees },
    { key: 'lighting', selected: inputs.lighting },
    { key: 'artificialGrass', selected: inputs.artificialGrass }
  ] as const;

  features.forEach(({ key, selected }) => {
    if (selected) {
      const config = FEATURE_CONFIGS[key];
      const unitCost = config.costs[inputs.budget];
      
      if (config.costType === 'binary') {
        totalCost += unitCost;
      } else {
        const areaUnits = Math.round((inputs.sizeM2 * config.areaPercentage) / 100);
        totalCost += areaUnits * unitCost;
      }
    }
  });

  const costWithBuffer = totalCost * (1 + BUFFER_PERCENTAGE / 100);
  return Math.round(costWithBuffer);
}

export function calculatePlans(inputs: CalculatorInputs): CalculatedPlan[] {
  const baseCost = calculateBaseCost(inputs);
  
  return PLAN_CONFIGS.map(config => {
    const totalCost = Math.round(baseCost * (1 + config.markupPercentage / 100));
    const downpayment = Math.round(totalCost * (config.downpaymentPercentage / 100));
    const moveInPayment = Math.round(totalCost * (config.moveInPercentage / 100));
    const remainingAmount = totalCost - downpayment - moveInPayment;
    const installmentAmount = Math.round(remainingAmount / config.tenure);
    
    return {
      tenure: config.tenure,
      totalCost,
      downpayment,
      moveInPayment,
      installmentAmount,
      installmentCount: config.tenure
    };
  });
}

export function convertCurrency(amount: number, from: Currency, to: Currency): number {
  if (from === to) return amount;
  
  if (from === 'AED' && to === 'USD') {
    return Math.round(amount * CURRENCY_RATES.AED_TO_USD * 100) / 100;
  }
  
  if (from === 'USD' && to === 'AED') {
    return Math.round(amount * CURRENCY_RATES.USD_TO_AED);
  }
  
  return amount;
}

export function formatCurrency(amount: number, currency: Currency): string {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: currency === 'USD' ? 2 : 0,
    maximumFractionDigits: currency === 'USD' ? 2 : 0,
  });
  
  return formatter.format(amount);
}

export function getBudgetLabel(budget: string): string {
  const labels = {
    budget: 'Budget',
    standard: 'Standard',
    premium: 'Premium',
    'ultra-luxury': 'Ultra Luxury'
  };
  
  return labels[budget as keyof typeof labels] || budget;
}