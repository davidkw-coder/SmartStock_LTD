import React, { useState } from 'react';
import Table from '../components/Table';
import Modal from '../components/Modal';
import { Plus } from 'lucide-react';

const Suppliers = () => {
    const [suppliers, setSuppliers] = useState([
        { id: 1, name: 'Techtronics Inc', contact: 'John Doe', email: 'john@techtronics.com', phone: '+1 234 567 8900' },
        { id: 2, name: 'FurniStore Wholesale', contact: 'Jane Smith', email: 'jane@furnistore.com', phone: '+1 987 654 3210' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentRecord, setCurrentRecord] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        contact: '',
        email: '',
        phone: '',
        address: ''
    });

    const handleOpenModal = (record = null) => {
        if (record) {
            setCurrentRecord(record);
            setFormData({
                name: record.name,
                contact: record.contact,
                email: record.email,
                phone: record.phone,
                address: record.address || ''
            });
        } else {
            setCurrentRecord(null);
            setFormData({ name: '', contact: '', email: '', phone: '', address: '' });
        }
        setIsModalOpen(true);
    };

    const handleSave = (e) => {
        e.preventDefault();
        if (currentRecord) {
            setSuppliers(suppliers.map(s => s.id === currentRecord.id ? { ...s, ...formData } : s));
        } else {
            setSuppliers([...suppliers, { ...formData, id: Date.now() }]);
        }
        setIsModalOpen(false);
    };

    const columns = [
        { header: 'Name', accessor: 'name' },
        { header: 'Contact Person', accessor: 'contact' },
        { header: 'Email', accessor: 'email' },
        { header: 'Phone', accessor: 'phone' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Suppliers</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage vendor contact information.</p>
                </div>
                <button onClick={() => handleOpenModal()} className="btn btn-primary flex items-center">
                    <Plus className="w-4 h-4 mr-2" /> Add Supplier
                </button>
            </div>

            <div className="card shadow-sm border-gray-100">
                <Table
                    columns={columns}
                    data={suppliers}
                    onEdit={handleOpenModal}
                    onDelete={(row) => {
                        if (window.confirm('Are you sure you want to delete this supplier?')) {
                            setSuppliers(suppliers.filter(s => s.id !== row.id));
                        }
                    }}
                />
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={currentRecord ? 'Edit Supplier' : 'Add New Supplier'}
            >
                <form onSubmit={handleSave} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Supplier Name</label>
                        <input required type="text" className="input mt-1" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Contact Person</label>
                        <input required type="text" className="input mt-1" value={formData.contact} onChange={(e) => setFormData({ ...formData, contact: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email</label>
                            <input type="email" className="input mt-1" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Phone</label>
                            <input type="text" className="input mt-1" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Address</label>
                        <textarea className="input mt-1 h-20" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
                    </div>

                    <div className="mt-6 flex justify-end space-x-3">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="btn bg-gray-100 text-gray-700 hover:bg-gray-200">Cancel</button>
                        <button type="submit" className="btn btn-primary">{currentRecord ? 'Update' : 'Save'} Supplier</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Suppliers;
