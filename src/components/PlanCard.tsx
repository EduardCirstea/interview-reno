import React from 'react';
import type { CalculatedPlan, Currency } from '../types/calculator';
import { convertCurrency, formatCurrency } from '../utils/calculatorUtils';
import { Card } from './ui/Card';
import { MdCheck } from 'react-icons/md';

interface PlanCardProps {
  plan: CalculatedPlan;
  currency: Currency;
  isPopular?: boolean;
}

export const PlanCard: React.FC<PlanCardProps> = ({ 
  plan, 
  currency, 
}) => {
  const convertAmount = (amount: number) => convertCurrency(amount, 'AED', currency);
  
  const getBadgeColor = (tenure: number) => {
    switch (tenure) {
      case 3: return 'bg-red-100 text-red-800';
      case 6: return 'bg-yellow-100 text-yellow-800';
      case 12: return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPlanTitle = (tenure: number) => {
    switch (tenure) {
      case 3: return 'Quick Start';
      case 6: return 'Balanced';
      case 12: return 'Extended';
      default: return `${tenure} Month Plan`;
    }
  };

  const getPlanDescription = (tenure: number) => {
    switch (tenure) {
      case 3: return 'Fast completion with higher monthly payments';
      case 6: return 'Perfect balance of time and affordability';
      case 12: return 'Lower monthly payments, extended timeline';
      default: return `${tenure} month payment plan`;
    }
  };

  return (
    <div className="relative">
      <Card className="h-full">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center mb-3">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getBadgeColor(plan.tenure)}`}>
              {plan.tenure} Months
            </span>
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-1">
            {getPlanTitle(plan.tenure)}
          </h3>
          
          <p className="text-sm text-gray-600">
            {getPlanDescription(plan.tenure)}
          </p>
        </div>

        <div className="space-y-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {formatCurrency(convertAmount(plan.totalCost), currency)}
            </div>
            <div className="text-sm text-gray-600">Total Project Cost</div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-700">Downpayment</span>
              <span className="text-sm font-semibold text-gray-900">
                {formatCurrency(convertAmount(plan.downpayment), currency)}
              </span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-700">Move-in Payment</span>
              <span className="text-sm font-semibold text-gray-900">
                {formatCurrency(convertAmount(plan.moveInPayment), currency)}
              </span>
            </div>
            
            <div className="flex justify-between items-center py-2">
              <span className="text-sm font-medium text-gray-700">
                Monthly Installments
                <span className="text-xs text-gray-500 block">
                  ({plan.installmentCount} payments)
                </span>
              </span>
              <span className="text-lg font-bold text-green-600">
                {formatCurrency(convertAmount(plan.installmentAmount), currency)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex items-center justify-center text-xs text-gray-500 space-x-4">
            <div className="flex items-center">
              <MdCheck className="w-4 h-4 text-green-500 mr-1" />
              Free consultation
            </div>
            <div className="flex items-center">
              <MdCheck className="w-4 h-4 text-green-500 mr-1" />
              Quality guarantee
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};