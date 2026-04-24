import React, { useState } from 'react';
import Table from '../components/Table';
import Modal from '../components/Modal';
import { Plus } from 'lucide-react';

const Stock = () => {
    const [stockEntries, setStockEntries] = useState([
        { id: 1, date: '2026-04-22', product: 'Laptop Pro', supplier: 'Techtronics Inc', quantity: 50, cost: 50000.00 },
        { id: 2, date: '2026-04-21', product: 'Office Chair', supplier: 'FurniStore Wholesale', quantity: 200, cost: 15000.00 },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        product: '',
        supplier: '',
        quantity: '',
        cost: '',
        batch_number: '',
        notes: ''
    });

    const handleOpenModal = () => {
        setFormData({
            date: new Date().toISOString().split('T')[0],
            product: '',
            supplier: '',
            quantity: '',
            cost: '',
            batch_number: '',
            notes: ''
        });
        setIsModalOpen(true);
    };

    const handleSave = (e) => {
        e.preventDefault();
        const newEntry = {
            ...formData,
            id: Date.now(),
            quantity: parseInt(formData.quantity),
            cost: parseFloat(formData.cost) * parseInt(formData.quantity)
        };
        setStockEntries([newEntry, ...stockEntries]);
        setIsModalOpen(false);
    };

    const columns = [
        { header: 'Date', accessor: 'date' },
        { header: 'Product', accessor: 'product' },
        { header: 'Supplier', accessor: 'supplier' },
        { header: 'Quantity', accessor: 'quantity' },
        { header: 'Total Cost ($)', render: (row) => row.cost.toFixed(2) },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Stock Entries</h1>
                    <p className="text-sm text-gray-500 mt-1">Record new inventory shipments received.</p>
                </div>
                <button onClick={handleOpenModal} className="btn btn-primary flex items-center">
                    <Plus className="w-4 h-4 mr-2" /> Add Stock Entry
                </button>
            </div>

            <div className="card shadow-sm border-gray-100">
                <Table
                    columns={columns}
                    data={stockEntries}
                />
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Record New Stock Entry"
            >
                <form onSubmit={handleSave} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Date</label>
                            <input required type="date" className="input mt-1" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Product</label>
                            <input required type="text" className="input mt-1" placeholder="Product Name" value={formData.product} onChange={(e) => setFormData({ ...formData, product: e.target.value })} />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Supplier</label>
                            <input required type="text" className="input mt-1" placeholder="Supplier Name" value={formData.supplier} onChange={(e) => setFormData({ ...formData, supplier: e.target.value })} />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Quantity</label>
                            <input required type="number" className="input mt-1" value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Cost per Unit ($)</label>
                            <input required type="number" step="0.01" className="input mt-1" value={formData.cost} onChange={(e) => setFormData({ ...formData, cost: e.target.value })} />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Batch Number</label>
                            <input type="text" className="input mt-1" placeholder="Batch or PO Number" value={formData.batch_number} onChange={(e) => setFormData({ ...formData, batch_number: e.target.value })} />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Notes</label>
                            <textarea className="input mt-1 h-16" value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} />
                        </div>
                    </div>

                    <div className="mt-6 flex justify-end space-x-3">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="btn bg-gray-100 text-gray-700 hover:bg-gray-200">Cancel</button>
                        <button type="submit" className="btn btn-primary">Save Entry</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Stock;
