export interface ProfileCalculation {
  name: string;
  length: number;
  quantity: number;
  description: string;
}

export interface CalculatorInputs {
  width: number;
  height: number;
  panels: number;
  type: 'window' | 'door';
}

/**
 * Standard deductions for a common aluminum sliding system (e.g., 70 series)
 * Values are in mm.
 */
export const calculateProfiles = (inputs: CalculatorInputs): ProfileCalculation[] => {
  const { width, height, panels, type } = inputs;
  
  // Frame Deductions
  const sideJambHeight = height;
  const topTrackWidth = width;
  const bottomTrackWidth = width;

  // Sash Deductions (Verticals)
  // Typically Interlock and Lock Stile are height - (top track + bottom track gap)
  const verticalDeduction = type === 'door' ? 45 : 35; 
  const lockStileLength = height - verticalDeduction;
  const interlockLength = height - verticalDeduction;

  // Sash Deductions (Horizontals)
  // This is more complex: (Total Width - (Frame overlaps + Interlock overlaps)) / panels
  // Simplified for 2 panels: (Width - 40) / 2
  const horizontalBase = (width - 60) / panels;
  const topRailLength = horizontalBase;
  const bottomRailLength = horizontalBase;

  // Glass Deductions
  // Glass is usually Rail Length + some overlap into the stile - gap
  const glassWidth = topRailLength + 15; 
  const glassHeight = lockStileLength - 65;

  // Dividers
  const topDividerLength = topRailLength;
  const bottomDividerLength = bottomRailLength;

  return [
    {
      name: 'Side Jamb',
      length: sideJambHeight,
      quantity: 2,
      description: 'Vertical frame sides'
    },
    {
      name: 'Top Track',
      length: topTrackWidth,
      quantity: 1,
      description: 'Upper horizontal frame'
    },
    {
      name: 'Bottom Track',
      length: bottomTrackWidth,
      quantity: 1,
      description: 'Lower horizontal frame'
    },
    {
      name: 'Lock Stile',
      length: lockStileLength,
      quantity: panels,
      description: 'Vertical sash profile with lock'
    },
    {
      name: 'Interlock',
      length: interlockLength,
      quantity: panels === 1 ? 0 : panels,
      description: 'Vertical sash profile where panels meet'
    },
    {
      name: 'Top Rail',
      length: topRailLength,
      quantity: panels,
      description: 'Upper horizontal sash profile'
    },
    {
      name: 'Bottom Rail',
      length: bottomRailLength,
      quantity: panels,
      description: 'Lower horizontal sash profile'
    },
    {
      name: 'Glass',
      length: glassWidth, // Using length for width in this object context
      quantity: panels,
      description: `Panel Glass (${glassWidth.toFixed(1)} x ${glassHeight.toFixed(1)} mm)`
    },
    {
      name: 'Top Divider',
      length: topDividerLength,
      quantity: 0, // Optional, default 0
      description: 'Horizontal glass divider (top)'
    },
    {
      name: 'Bottom Divider',
      length: bottomDividerLength,
      quantity: 0, // Optional, default 0
      description: 'Horizontal glass divider (bottom)'
    }
  ];
};
