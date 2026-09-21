export interface ProductRow {
  id: string;
  quality: string;
  qty: number | null;
  rate: number | null;
}

export interface PartState {
  products: ProductRow[];
  recovery: ProductRow[];
  realOutput: number | null;
}

export interface CalculationData {
  id?: string;
  title: string;
  createdAt?: string;
  updatedAt?: string;
  partA75: PartState;
  partA55: PartState;
  partB: PartState;
}

export interface SinglePartResult {
  productAmounts: number[];
  totalQty: number;
  totalAmount: number;
  recoveryAmounts: number[];
  recoverTotalQty: number;
  recoverTotalAmount: number;
  outputQty: number;
  outputAmount: number;
  realOutput: number;
  loss: number;
  rate: number;
}

export interface CalculationResult {
  partA75: SinglePartResult;
  partA55: SinglePartResult;
  partB: SinglePartResult;
  netRate75: number;
  netRate55: number;
}

export const BASELINE_CALCULATION_DATA: CalculationData = {
  title: 'Calculator',
  partA75: {
    products: [
      { id: 'pa75-1', quality: 'WATER', qty: 1000, rate: null },
      { id: 'pa75-2', quality: 'CAUSTIC SODA', qty: 150, rate: 53 },
      { id: 'pa75-3', quality: 'BISPHINOL A', qty: 600, rate: 160 },
      { id: 'pa75-4', quality: 'TOLLUNE', qty: 520, rate: 108 },
      { id: 'pa75-5', quality: 'ECH', qty: 360, rate: 195 },
      { id: 'pa75-6', quality: 'ACITIC ACIDE', qty: 15, rate: 75 },
      { id: 'pa75-9', quality: 'NBA', qty: 66, rate: 150 },
    ],
    recovery: [
      { id: 'pa75r-1', quality: 'WATER', qty: 1378.65, rate: null },
      { id: 'pa75r-2', quality: 'TOLLUNE', qty: 350.85, rate: 108 },
    ],
    realOutput: 0,
  },
  partA55: {
    products: [
      { id: 'pa55-1', quality: 'PAINT PASS', qty: 500, rate: 62 },
      { id: 'pa55-2', quality: 'OPA', qty: 22.5, rate: 180 },
      { id: 'pa55-3', quality: 'Epoxy Resin 55%', qty: 0, rate: 0 },
    ],
    recovery: [],
    realOutput: 0,
  },
  partB: {
    products: [
      { id: 'pb-1', quality: 'NBA', qty: 1000, rate: 150 },
      { id: 'pb-2', quality: 'PARAFORMATE', qty: 400, rate: 110 },
      { id: 'pb-3', quality: 'MELAMINE', qty: 230, rate: 200 },
      { id: 'pb-4', quality: 'URIYA', qty: 120, rate: 65 },
      { id: 'pb-5', quality: 'ACITIC ACIDE', qty: 2, rate: 75 },
      { id: 'pb-6', quality: 'CAUSTIC SODA', qty: 1, rate: 53 },
      { id: 'pb-7', quality: 'PATHELIC', qty: 1.5, rate: 185 },
      { id: 'pb-8', quality: 'MIX XYLENE', qty: 44, rate: 108 },
      { id: 'pb-9', quality: 'PAINT PASS', qty: 407, rate: 62 },
    ],
    recovery: [
      { id: 'pbr-1', quality: 'WATER', qty: 66.1, rate: null },
      { id: 'pbr-2', quality: 'NBA', qty: 392.5, rate: 150 },
    ],
    realOutput: 0,
  },
};
