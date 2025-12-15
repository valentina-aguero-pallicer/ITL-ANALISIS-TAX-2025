export interface MonthlyData {
  month: string;
  taxableSales: number;
  exemptSales: number;
  nonTaxableSales: number;
  vatOutput: number;
}

export interface JurisdictionData {
  name: string;
  baseTaxable: number;
  baseExempt: number;
  total: number;
  percentage: number;
}

export interface ClientData {
  name: string;
  taxable: number;
  exempt: number;
  total: number;
  vat: number;
}
