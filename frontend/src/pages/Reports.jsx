import React, { useState, useEffect } from 'react';
import { BarChart3, PieChart, TrendingUp, Download, FileSpreadsheet, Loader2, AlertCircle } from 'lucide-react';
import api from '../services/api';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const Reports = () => {
    const [salesData, setSalesData] = useState([]);
    const [lowStockData, setLowStockData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchReportData();
    }, []);

    const fetchReportData = async () => {
        try {
            setLoading(true);
            const [salesRes, stockRes] = await Promise.all([
                api.get('/reports/sales'),
                api.get('/reports/low-stock')
            ]);
            setSalesData(salesRes.data.data.report || []);
            setLowStockData(stockRes.data.data.products || []);
            setError(null);
        } catch (err) {
            console.error('Error fetching reports:', err);
            if (!err.response) {
                setError('Could not connect to the backend server. Using demo data for preview.');
                setSalesData([
                    { product_id: 1, product_name: 'Laptop Pro', category: 'Electronics', total_transactions: 12, total_units_sold: 25, total_revenue: 32499.75 },
                    { product_id: 2, product_name: 'Office Chair', category: 'Furniture', total_transactions: 8, total_units_sold: 15, total_revenue: 2992.50 },
                    { product_id: 3, product_name: 'Wireless Mouse', category: 'Accessories', total_transactions: 20, total_units_sold: 45, total_revenue: 1349.55 },
                ]);
                setLowStockData([
                    { product_id: 3, name: 'Wireless Mouse', category: 'Accessories', current_stock: 8, reorder_level: 15 },
                    { product_id: 4, name: 'HDMI Cable', category: 'Accessories', current_stock: 3, reorder_level: 10 }
                ]);
            } else {
                setError(`API Error: ${err.response.data?.message || 'Failed to load report data'}`);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleExportCSV = () => {
        if (!salesData.length) return;
        const headers = ['Product Name', 'Category', 'Transactions', 'Units Sold', 'Revenue'];
        const csvRows = [
            headers.join(','),
            ...salesData.map(item => [
                `"${item.product_name}"`,
                `"${item.category}"`,
                item.total_transactions,
                item.total_units_sold,
                item.total_revenue
            ].join(','))
        ];
        const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.setAttribute('hidden', ''); a.setAttribute('href', url);
        a.setAttribute('download', `sales_report_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
    };

    const handleDownloadPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(20); doc.text('SmartStock Ltd - Performance Report', 14, 22);
        doc.setFontSize(11); doc.setTextColor(100);
        doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30);
        doc.setFontSize(16); doc.setTextColor(0); doc.text('Sales Performance Summary', 14, 45);

        const salesTableData = salesData.map(item => [
            item.product_name, item.category, item.total_units_sold, `$${parseFloat(item.total_revenue).toFixed(2)}`
        ]);
        doc.autoTable({
            startY: 50,
            head: [['Product', 'Category', 'Units Sold', 'Revenue']],
            body: salesTableData,
            theme: 'grid',
            headStyles: { fillColor: [79, 70, 229] }
        });

        const finalY = doc.lastAutoTable.finalY || 50;
        doc.setFontSize(16); doc.text('Inventory Alert: Low Stock Items', 14, finalY + 15);
        const stockTableData = lowStockData.map(item => [
            item.name, item.category, item.current_stock, item.reorder_level
        ]);
        doc.autoTable({
            startY: finalY + 20,
            head: [['Product', 'Category', 'Current Stock', 'Reorder Level']],
            body: stockTableData,
            theme: 'grid',
            headStyles: { fillColor: [239, 68, 68] }
        });
        doc.save(`smartstock_report_${new Date().toISOString().split('T')[0]}.pdf`);
    };

    if (loading) {
        return (
            <div className="flex h-[60vh] items-center justify-center">
                <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
                    <p className="text-sm text-gray-500 mt-1">Detailed performance summary and inventory health.</p>
                </div>
                <div className="flex space-x-3 w-full sm:w-auto">
                    <button onClick={handleExportCSV} className="flex-1 sm:flex-none inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors shadow-sm">
                        <FileSpreadsheet className="w-4 h-4 mr-2 text-green-600" /> Export CSV
                    </button>
                    <button onClick={handleDownloadPDF} className="flex-1 sm:flex-none inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-sm">
                        <Download className="w-4 h-4 mr-2" /> Download PDF
                    </button>
                </div>
            </div>

            {error && (
                <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-lg flex items-center shadow-sm">
                    <AlertCircle className="w-5 h-4 mr-3 text-amber-500" />
                    <span className="text-sm font-medium">{error}</span>
                </div>
            )}

            <div className="grid grid-cols-1 gap-6">
                {/* Sales Table Replacement for Charts */}
                <div className="card shadow-md border-0 bg-white rounded-xl p-6 overflow-x-auto">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-gray-900">Sales Performance Summary</h3>
                        <BarChart3 className="w-5 h-5 text-gray-400" />
                    </div>
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead>
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Units Sold</th>
                                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {salesData.map((item, idx) => (
                                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.product_name}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">{item.category}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-right text-gray-900">{item.total_units_sold}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-right font-semibold text-indigo-600">${parseFloat(item.total_revenue).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="card shadow-md border-0 bg-white rounded-xl p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-gray-900">Inventory Health & Insights</h3>
                        <TrendingUp className="w-5 h-5 text-green-500" />
                    </div>
                    <div className="space-y-4">
                        {salesData.length > 0 && (
                            <div className="p-4 bg-green-50 rounded-lg border border-green-100 flex items-start">
                                <TrendingUp className="w-5 h-5 text-green-600 mr-3 mt-0.5" />
                                <div>
                                    <p className="text-sm font-semibold text-green-900">Top Seller: {salesData[0]?.product_name}</p>
                                    <p className="text-xs text-green-700 mt-1">Responsible for ${parseFloat(salesData[0]?.total_revenue).toLocaleString()} in revenue this period.</p>
                                </div>
                            </div>
                        )}

                        {lowStockData.length > 0 && (
                            <div className="p-4 bg-amber-50 rounded-lg border border-amber-100 flex items-start">
                                <AlertCircle className="w-5 h-5 text-amber-600 mr-3 mt-0.5" />
                                <div>
                                    <p className="text-sm font-semibold text-amber-900">Stock Alert: {lowStockData.length} items low</p>
                                    <p className="text-xs text-amber-700 mt-1">Consider restocking {lowStockData.slice(0, 3).map(i => i.name).join(', ')} soon.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;
