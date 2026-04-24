import React, { useState } from 'react';
import Table from '../components/Table';
import Modal from '../components/Modal';
import { Plus } from 'lucide-react';

const Sales = () => {
    const [sales, setSales] = useState([
        { id: 1, date: '2026-04-22 10:42 AM', product: 'Laptop Pro', quantity: 2, total: 2599.98, status: 'Completed' },
        { id: 2, date: '2026-04-21 03:15 PM', product: 'Office Chair', quantity: 5, total: 997.50, status: 'Completed' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        date: new Date().toLocaleString(),
        product: '',
        quantity: '',
        selling_price: '',
        buyer_info: '',
        invoice_number: ''
    });

    const handleOpenModal = () => {
        setFormData({
            date: new Date().toLocaleString(),
            product: '',
            quantity: '',
            selling_price: '',
            buyer_info: '',
            invoice_number: `INV-${Math.floor(1000 + Math.random() * 9000)}`
        });
        setIsModalOpen(true);
    };

    const handleSave = (e) => {
        e.preventDefault();
        const newEntry = {
            ...formData,
            id: Date.now(),
            quantity: parseInt(formData.quantity),
            total: parseFloat(formData.selling_price) * parseInt(formData.quantity),
            status: 'Completed'
        };
        setSales([newEntry, ...sales]);
        setIsModalOpen(false);
    };

    const columns = [
        { header: 'Date', accessor: 'date' },
        { header: 'Product', accessor: 'product' },
        { header: 'Qty', accessor: 'quantity' },
        { header: 'Total ($)', render: (row) => row.total.toFixed(2) },
        {
            header: 'Status',
            render: (row) => (
                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                    {row.status}
                </span>
            )
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Sales Record</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage and view all sales transactions.</p>
                </div>
                <button onClick={handleOpenModal} className="btn btn-primary flex items-center">
                    <Plus className="w-4 h-4 mr-2" /> New Sale
                </button>
            </div>

            <div className="card shadow-sm border-gray-100">
                <Table
                    columns={columns}
                    data={sales}
                />
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Record New Sale"
            >
                <form onSubmit={handleSave} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Invoice Number</label>
                            <input required type="text" className="input mt-1 bg-gray-50" readOnly value={formData.invoice_number} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Date/Time</label>
                            <input required type="text" className="input mt-1 bg-gray-50" readOnly value={formData.date} />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Product</label>
                        <input required type="text" className="input mt-1" placeholder="Product Name" value={formData.product} onChange={(e) => setFormData({ ...formData, product: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Quantity</label>
                            <input required type="number" className="input mt-1" value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Unit Price ($)</label>
                            <input required type="number" step="0.01" className="input mt-1" value={formData.selling_price} onChange={(e) => setFormData({ ...formData, selling_price: e.target.value })} />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Buyer Information</label>
                        <input type="text" className="input mt-1" placeholder="Customer Name or Email" value={formData.buyer_info} onChange={(e) => setFormData({ ...formData, buyer_info: e.target.value })} />
                    </div>

                    <div className="mt-6 flex justify-end space-x-3">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="btn bg-gray-100 text-gray-700 hover:bg-gray-200">Cancel</button>
                        <button type="submit" className="btn btn-primary">Save Sale</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Sales;
