import React from 'react';
import { Check } from 'lucide-react';

export const StepIndicator = ({ currentStep, setStep }) => {
  const steps = [
    { number: 1, title: 'Dates & Guests' },
    { number: 2, title: 'Suite Selection' },
    { number: 3, title: 'Guest Details' },
    { number: 4, title: 'Confirmation' },
  ];

  return (
    <div className="w-full bg-cream-light border border-sand/30 p-4 md:p-6 mb-10 shadow-luxury">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        {steps.map((step, idx) => {
          const isCompleted = currentStep > step.number;
          const isActive = currentStep === step.number;

          return (
            <React.Fragment key={step.number}>
              <div
                onClick={() => {
                  if (isCompleted) setStep(step.number);
                }}
                className={`flex items-center space-x-2 md:space-x-3 cursor-pointer ${
                  isCompleted ? 'hover:text-gold' : ''
                }`}
              >
                <div
                  className={`w-7 h-7 md:w-9 md:h-9 flex items-center justify-center text-xs font-semibold tracking-wider transition-all duration-300 ${
                    isActive
                      ? 'bg-gold text-charcoal shadow-gold-glow'
                      : isCompleted
                      ? 'bg-charcoal text-gold'
                      : 'bg-cream border border-sand/40 text-charcoal/40'
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4 text-gold" /> : step.number}
                </div>

                <div className="hidden sm:block text-left">
                  <p
                    className={`text-[10px] uppercase tracking-ultra font-semibold ${
                      isActive ? 'text-gold' : 'text-charcoal/40'
                    }`}
                  >
                    Step 0{step.number}
                  </p>
                  <p
                    className={`text-xs font-display tracking-wider ${
                      isActive ? 'text-charcoal font-medium' : 'text-charcoal/60'
                    }`}
                  >
                    {step.title}
                  </p>
                </div>
              </div>

              {idx < steps.length - 1 && (
                <div
                  className={`flex-1 h-[1px] mx-2 md:mx-4 transition-colors duration-500 ${
                    currentStep > step.number ? 'bg-gold' : 'bg-sand/30'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
