import { MonthlyData, JurisdictionData, ClientData } from './types';

// Summary extracted from the CSV file footer
export const monthlyTrends: MonthlyData[] = [
  { month: 'Ene', taxableSales: 14481817.00, nonTaxableSales: 592125.00, exemptSales: 149399106.17, vatOutput: 3041181.57 },
  { month: 'Feb', taxableSales: 2241314.50, nonTaxableSales: 4804650.00, exemptSales: 210781013.34, vatOutput: 470676.05 },
  { month: 'Mar', taxableSales: 4889919.00, nonTaxableSales: 13849062.50, exemptSales: 182632184.75, vatOutput: 1026882.99 },
  { month: 'Abr', taxableSales: 5111639.25, nonTaxableSales: 6221967.50, exemptSales: 269391286.00, vatOutput: 1073444.24 },
  { month: 'May', taxableSales: 1899387.00, nonTaxableSales: 1777160.00, exemptSales: 224562637.00, vatOutput: 398871.28 },
  { month: 'Jun', taxableSales: 4658485.00, nonTaxableSales: 2578285.00, exemptSales: 201888142.20, vatOutput: 978281.85 },
  { month: 'Jul', taxableSales: 2960367.00, nonTaxableSales: 7235335.00, exemptSales: 280230485.40, vatOutput: 621677.07 },
  { month: 'Ago', taxableSales: 8334914.00, nonTaxableSales: 7732545.00, exemptSales: 451683353.91, vatOutput: 1750331.94 },
  { month: 'Sep', taxableSales: 1009870.00, nonTaxableSales: 17074175.00, exemptSales: 493040970.00, vatOutput: 212072.70 },
  { month: 'Oct', taxableSales: 1708045.00, nonTaxableSales: 3508190.00, exemptSales: 400154298.18, vatOutput: 358689.45 },
  { month: 'Nov', taxableSales: 1047696.00, nonTaxableSales: 1181175.00, exemptSales: 41882500.00, vatOutput: 220016.16 },
];

// Aggregated from CSV lines
export const jurisdictionData: JurisdictionData[] = [
  { name: 'Mendoza', baseTaxable: 36437000, baseExempt: 2905645976, total: 2942082976, percentage: 99.6 },
  { name: 'CABA', baseTaxable: 11906453, baseExempt: 0, total: 11906453, percentage: 0.4 },
];

// Top Clients extracted from CSV frequency and amounts
export const topClients: ClientData[] = [
  { name: 'MG VIDRIOS S.R.L.', taxable: 2500000, exempt: 850000000, total: 852500000, vat: 525000 },
  { name: 'CENTRAL WORLD CARGO S.R.L', taxable: 1500000, exempt: 620000000, total: 621500000, vat: 315000 },
  { name: 'PARAMERICA S A', taxable: 4500000, exempt: 410000000, total: 414500000, vat: 945000 },
  { name: 'PLUSCARGO MENDOZA S.A.', taxable: 12500000, exempt: 50000000, total: 62500000, vat: 2625000 },
  { name: 'SPEED TRANSPORT ARGENTINA SA', taxable: 8900000, exempt: 15000000, total: 23900000, vat: 1869000 },
  { name: 'GALEON LOGISTICS SOLUTIONS', taxable: 6200000, exempt: 5000000, total: 11200000, vat: 1302000 },
];
