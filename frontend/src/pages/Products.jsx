import React, { useState } from 'react';
import Table from '../components/Table';
import Modal from '../components/Modal';
import { Plus, Search } from 'lucide-react';

const Products = () => {
  const [products, setProducts] = useState([
    { id: 1, name: 'Laptop Pro', category: 'Electronics', price: 1299.99, stock: 45, reorderLevel: 10 },
    { id: 2, name: 'Office Chair', category: 'Furniture', price: 199.50, stock: 120, reorderLevel: 20 },
    { id: 3, name: 'Wireless Mouse', category: 'Accessories', price: 29.99, stock: 8, reorderLevel: 15 },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    unit_price: '',
    reorder_level: '',
  });

  const handleOpenModal = (record = null) => {
    if (record) {
      setCurrentRecord(record);
      setFormData({
        name: record.name,
        description: record.description || '',
        category: record.category || '',
        unit_price: record.price || record.unit_price,
        reorder_level: record.reorderLevel || record.reorder_level,
      });
    } else {
      setCurrentRecord(null);
      setFormData({ name: '', description: '', category: '', unit_price: '', reorder_level: '' });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const savePayload = {
      ...formData,
      price: parseFloat(formData.unit_price),
      reorderLevel: parseInt(formData.reorder_level),
      stock: currentRecord ? currentRecord.stock : 0 // current_stock is 0 for new
    };

    if (currentRecord) {
      setProducts(products.map(p => p.id === currentRecord.id ? { ...p, ...savePayload } : p));
    } else {
      setProducts([...products, { ...savePayload, id: Date.now() }]);
    }
    setIsModalOpen(false);
  };

  const columns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Category', accessor: 'category' },
    { header: 'Price ($)', render: (row) => row.price.toFixed(2) },
    {
      header: 'Stock',
      render: (row) => (
        <span className={row.stock <= row.reorderLevel ? 'text-red-600 font-bold' : ''}>
          {row.stock}
        </span>
      )
    },
    { header: 'Reorder Level', accessor: 'reorderLevel' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your inventory products and stock levels.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn btn-primary flex items-center">
          <Plus className="w-4 h-4 mr-2" /> Add Product
        </button>
      </div>

      <div className="card space-y-4 shadow-sm border-gray-100">
        <div className="flex w-full sm:w-96 relative rounded-md shadow-sm">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            className="pl-10 block w-full input"
            placeholder="Search products..."
          />
        </div>

        <Table
          columns={columns}
          data={products}
          onEdit={handleOpenModal}
          onDelete={(row) => {
            if (window.confirm('Are you sure you want to delete this product?')) {
              setProducts(products.filter(p => p.id !== row.id));
            }
          }}
        />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={currentRecord ? 'Edit Product' : 'Add New Product'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Product Name</label>
            <input required type="text" className="input mt-1" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea className="input mt-1 h-20" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Category</label>
              <input type="text" className="input mt-1" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Unit Price ($)</label>
              <input required type="number" step="0.01" className="input mt-1" value={formData.unit_price} onChange={(e) => setFormData({ ...formData, unit_price: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Reorder Level</label>
            <input required type="number" className="input mt-1" value={formData.reorder_level} onChange={(e) => setFormData({ ...formData, reorder_level: e.target.value })} />
          </div>

          <div className="mt-6 flex justify-end space-x-3">
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn bg-gray-100 text-gray-700 hover:bg-gray-200">Cancel</button>
            <button type="submit" className="btn btn-primary">{currentRecord ? 'Update' : 'Save'} Product</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Products;
