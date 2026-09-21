import { describe, it, expect } from 'vitest';
import { calculateAll, calculatePart, calculateRowAmount } from './calculator';
import { BASELINE_CALCULATION_DATA, CalculationData } from '../types/calculation';

describe('Calculator Engine', () => {
  it('calculates row amounts correctly', () => {
    expect(calculateRowAmount(100, 50)).toBe(5000);
    expect(calculateRowAmount(1000, null)).toBe(0);
    expect(calculateRowAmount(null, 50)).toBe(0);
    expect(calculateRowAmount(0, 50)).toBe(0);
  });

  it('matches Part A 75% (without PAINT PASS and OPA) and Part A 55% baseline calculations with default realOutput = 0', () => {
    const result = calculateAll(BASELINE_CALCULATION_DATA);

    // Part A 75% (PAINT PASS & OPA removed, default realOutput = 0)
    expect(result.partA75.totalQty).toBeCloseTo(2711, 4);
    expect(result.partA75.totalAmount).toBeCloseTo(241335, 4);
    expect(result.partA75.recoverTotalQty).toBeCloseTo(1729.5, 4);
    expect(result.partA75.recoverTotalAmount).toBeCloseTo(37891.8, 4);
    expect(result.partA75.outputQty).toBeCloseTo(981.5, 4);
    expect(result.partA75.outputAmount).toBeCloseTo(203443.2, 4);
    expect(result.partA75.realOutput).toBe(0);
    expect(result.partA75.loss).toBeCloseTo(981.5, 4);
    expect(result.partA75.rate).toBe(0);

    // When user enters Real Output (e.g. 1426)
    const testData = JSON.parse(JSON.stringify(BASELINE_CALCULATION_DATA));
    testData.partA75.realOutput = 1426;
    const testResult = calculateAll(testData);
    expect(testResult.partA75.loss).toBeCloseTo(981.5 - 1426, 4);
    expect(testResult.partA75.rate).toBeCloseTo(203443.2 / 1426, 4);

    // Part A 55% (3 fields)
    expect(result.partA55.totalQty).toBeCloseTo(522.5, 4);
    expect(result.partA55.totalAmount).toBeCloseTo(35050, 4);
    expect(result.partA55.outputQty).toBeCloseTo(522.5, 4);
    expect(result.partA55.outputAmount).toBeCloseTo(35050, 4);
    expect(result.partA55.realOutput).toBe(0);
    expect(result.partA55.loss).toBeCloseTo(522.5, 4);
    expect(result.partA55.rate).toBe(0);

    // Part B
    expect(result.partB.totalQty).toBeCloseTo(2205.5, 4);
    expect(result.partB.totalAmount).toBeCloseTo(278266.5, 4);
    expect(result.partB.recoverTotalQty).toBeCloseTo(458.6, 4);
    expect(result.partB.recoverTotalAmount).toBeCloseTo(58875, 4);
    expect(result.partB.outputQty).toBeCloseTo(1746.9, 4);
    expect(result.partB.outputAmount).toBeCloseTo(219391.5, 4);
    expect(result.partB.realOutput).toBe(0);
    expect(result.partB.loss).toBeCloseTo(1746.9, 4);
    expect(result.partB.rate).toBe(0);
  });

  it('automatically updates calculations when new dynamic product row is added', () => {
    const updatedData: CalculationData = JSON.parse(JSON.stringify(BASELINE_CALCULATION_DATA));
    
    // Add a new dynamic product to Part A 75%
    updatedData.partA75.products.push({
      id: 'pa75-new',
      quality: 'NEW PRODUCT X',
      qty: 100,
      rate: 200,
    }); // amount = 20000

    const result = calculateAll(updatedData);

    expect(result.partA75.totalQty).toBeCloseTo(2811, 4);
    expect(result.partA75.totalAmount).toBeCloseTo(261335, 4);
    expect(result.partA75.outputQty).toBeCloseTo(1081.5, 4);
    expect(result.partA75.outputAmount).toBeCloseTo(223443.2, 4);
  });

  it('safely handles zero Real Output without crashing', () => {
    const updatedData: CalculationData = JSON.parse(JSON.stringify(BASELINE_CALCULATION_DATA));
    updatedData.partA75.realOutput = 0;

    const result = calculateAll(updatedData);
    expect(result.partA75.rate).toBe(0);
    expect(result.netRate75).toBeCloseTo(result.partB.rate / 2, 4);
  });
});
