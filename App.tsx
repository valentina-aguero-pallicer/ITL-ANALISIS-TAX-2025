import React, { useState } from 'react';
import { 
  Banknote, 
  TrendingUp, 
  Scale, 
  FileText, 
  PieChart as PieChartIcon,
  Download,
  Filter,
  Users,
  ShieldAlert
} from 'lucide-react';
import { monthlyTrends, jurisdictionData, topClients } from './data';
import { StatCard } from './components/StatCard';
import { SalesTrendChart, JurisdictionChart, VatGeneratedChart } from './components/Charts';
import { JurisdictionTable, ClientsTable } from './components/Tables';

// Helper for total calculations
const totalTaxable = monthlyTrends.reduce((acc, curr) => acc + curr.taxableSales, 0);
const totalExempt = monthlyTrends.reduce((acc, curr) => acc + curr.exemptSales, 0);
const totalNonTaxable = monthlyTrends.reduce((acc, curr) => acc + curr.nonTaxableSales, 0);
const totalSales = totalTaxable + totalExempt + totalNonTaxable;
const totalVat = monthlyTrends.reduce((acc, curr) => acc + curr.vatOutput, 0);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'vat' | 'iibb'>('overview');

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center bg-indigo-600 rounded-lg p-2 mr-3">
                <Banknote className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900">TaxAnalytics ITL 2025</span>
            </div>
            <div className="flex items-center space-x-4">
               <span className="hidden md:inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                 Datos Actualizados: Nov 2025
               </span>
               <button className="p-2 text-gray-400 hover:text-gray-600">
                 <Filter className="h-5 w-5" />
               </button>
               <button className="p-2 text-gray-400 hover:text-gray-600">
                 <Download className="h-5 w-5" />
               </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Tablero de Control Fiscal</h1>
          <p className="mt-1 text-sm text-gray-500">Análisis detallado de ventas gravadas, no gravadas, operaciones exentas e impacto en IVA/IIBB.</p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <StatCard 
            title="Total Facturado" 
            value={formatCurrency(totalSales)} 
            icon={<TrendingUp className="h-6 w-6" />}
            color="blue"
            subtitle="Global 2025"
          />
          <StatCard 
            title="Ventas Gravadas" 
            value={formatCurrency(totalTaxable)} 
            subtitle="Base Imponible IVA"
            icon={<Scale className="h-6 w-6" />}
            color="purple"
          />
           <StatCard 
            title="Op. Exentas" 
            value={formatCurrency(totalExempt)} 
            icon={<FileText className="h-6 w-6" />}
            color="green"
            trend="up"
            trendValue="95% vol."
          />
          <StatCard 
            title="No Gravado" 
            value={formatCurrency(totalNonTaxable)} 
            icon={<ShieldAlert className="h-6 w-6" />}
            color="blue"
            subtitle="Conceptos no alcanzados"
          />
          <StatCard 
            title="Débito Fiscal" 
            value={formatCurrency(totalVat)} 
            icon={<Banknote className="h-6 w-6" />}
            color="red"
            subtitle="IVA a Pagar"
          />
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('overview')}
              className={`${
                activeTab === 'overview'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Visión General
            </button>
            <button
              onClick={() => setActiveTab('vat')}
              className={`${
                activeTab === 'vat'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
            >
              <Users className="w-4 h-4 mr-2" />
              Clientes e IVA
            </button>
            <button
              onClick={() => setActiveTab('iibb')}
              className={`${
                activeTab === 'iibb'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
            >
              <PieChartIcon className="w-4 h-4 mr-2" />
              Jurisdicciones
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <SalesTrendChart data={monthlyTrends} />
                </div>
                <div>
                   <JurisdictionChart data={jurisdictionData} />
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                 <h3 className="text-lg font-semibold text-gray-800 mb-4">Evolución Mensual Detallada</h3>
                 <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead>
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mes</th>
                          <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Neto Gravado</th>
                          <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">No Gravado</th>
                          <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Op. Exentas</th>
                          <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">IVA Débito</th>
                          <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {monthlyTrends.map((row) => (
                          <tr key={row.month} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.month} 2025</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">{formatCurrency(row.taxableSales)}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-600 text-right">{formatCurrency(row.nonTaxableSales)}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-emerald-600 text-right font-medium">{formatCurrency(row.exemptSales)}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-rose-600 text-right">{formatCurrency(row.vatOutput)}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold text-right">{formatCurrency(row.taxableSales + row.nonTaxableSales + row.exemptSales + row.vatOutput)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                 </div>
              </div>
            </>
          )}

          {/* VAT TAB */}
          {activeTab === 'vat' && (
            <>
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <VatGeneratedChart data={monthlyTrends} />
                 <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-center">
                    <div className="text-center mb-6">
                      <h3 className="text-lg font-semibold text-gray-800">Impacto Fiscal</h3>
                      <p className="text-sm text-gray-500">Relación entre volumen operativo e impuestos</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-emerald-50 rounded-xl text-center">
                        <p className="text-xs text-emerald-600 font-medium uppercase">Tasa Efectiva IVA</p>
                        <p className="text-2xl font-bold text-emerald-700">{(totalVat / totalSales * 100).toFixed(2)}%</p>
                        <p className="text-xs text-emerald-500 mt-1">Sobre Total Facturado</p>
                      </div>
                      <div className="p-4 bg-blue-50 rounded-xl text-center">
                        <p className="text-xs text-blue-600 font-medium uppercase">Proporción Exenta</p>
                        <p className="text-2xl font-bold text-blue-700">{(totalExempt / totalSales * 100).toFixed(1)}%</p>
                        <p className="text-xs text-blue-500 mt-1">Del volumen de ventas</p>
                      </div>
                    </div>
                 </div>
               </div>
               
               <div>
                 <h3 className="text-lg font-semibold text-gray-800 mb-4">Principales Clientes y Volumen Operado</h3>
                 <ClientsTable data={topClients} />
               </div>
            </>
          )}

          {/* IIBB TAB */}
          {activeTab === 'iibb' && (
            <>
              <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm mb-6">
                 <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Distribución Geográfica</h3>
                      <p className="text-sm text-gray-500">Base imponible total por jurisdicción (Gravado + Exento)</p>
                    </div>
                    <div className="text-right">
                       <p className="text-sm text-gray-500">Total Bases</p>
                       <p className="text-2xl font-bold text-indigo-600">{formatCurrency(jurisdictionData.reduce((acc, curr) => acc + curr.total, 0))}</p>
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <JurisdictionChart data={jurisdictionData} />
                <div className="flex flex-col justify-center">
                   <h3 className="text-lg font-semibold text-gray-800 mb-4">Detalle por Jurisdicción</h3>
                   <JurisdictionTable data={jurisdictionData} />
                </div>
              </div>
            </>
          )}

        </div>
      </main>
    </div>
  );
};

export default App;
