import { useState, useEffect } from 'react';
import products from '../data/product-item.json';
import { Save, List, Trash2, CheckCircle, Package } from 'lucide-react';

export default function SalesJournal() {
  const [transactions, setTransactions] = useState([]);
  
  const [isManualMode, setIsManualMode] = useState(false);
  const [selectedItemName, setSelectedItemName] = useState('');
  
  const [customName, setCustomName] = useState('');
  const [customCategory, setCustomCategory] = useState('');
  const [customPrice, setCustomPrice] = useState(0);
  
  const [qty, setQty] = useState(1);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    const savedData = localStorage.getItem('pos_transactions');
    if (savedData) setTransactions(JSON.parse(savedData));
  }, []);

  let unitPrice = 0;
  if (isManualMode) {
    unitPrice = parseFloat(customPrice) || 0;
  } else {
    const product = products.find(p => p.itemName === selectedItemName);
    unitPrice = product ? product.unitPrice : 0;
  }
  const totalPrice = unitPrice * qty;

  const handleSave = () => {
    if (qty <= 0) return alert("Quantity must be greater than 0");
    if (!date) return alert("Please select a date");
    
    let newItem = {};

    if (isManualMode) {
      if (!customName || !customCategory || unitPrice <= 0) {
        return alert("Please fill all custom item details");
      }
      newItem = { itemName: customName, category: customCategory, unitPrice: unitPrice };
    } else {
      const product = products.find(p => p.itemName === selectedItemName);
      if (!product) return alert("Please select a product");
      newItem = { itemName: product.itemName, category: product.category, unitPrice: product.unitPrice };
    }

    const newTransaction = {
      id: Date.now(),
      ...newItem,
      quantity: parseInt(qty),
      totalPrice: totalPrice,
      date: date
    };

    const newTransList = [newTransaction, ...transactions];
    setTransactions(newTransList);
    localStorage.setItem('pos_transactions', JSON.stringify(newTransList));

    setQty(1);
    if(isManualMode) { setCustomName(''); setCustomCategory(''); setCustomPrice(0); } 
    else { setSelectedItemName(''); }
  };

  const handleDelete = (id) => {
    if(confirm('Delete this record?')) {
      const updated = transactions.filter(t => t.id !== id);
      setTransactions(updated);
      localStorage.setItem('pos_transactions', JSON.stringify(updated));
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#1e3c72' }}>
        <List /> Sales Journal
      </h2>
      
      <div className="card" style={{ borderTop: '4px solid #1e3c72' }}>
        <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', justifyContent: 'center' }}>
          <button 
            onClick={() => setIsManualMode(false)}
            className={!isManualMode ? "btn-primary" : "btn-secondary"}
            style={{ width: '200px' }}
          >
            <Package size={18} /> Select Product
          </button>
          <button 
            onClick={() => setIsManualMode(true)}
            className={isManualMode ? "btn-primary" : "btn-secondary"}
            style={{ width: '200px' }}
          >
             + Custom Item
          </button>
        </div>

        <div className="flex-row">
          {!isManualMode ? (
            <div className="flex-col" style={{ flex: 2 }}>
              <label>Product List:</label>
              <select value={selectedItemName} onChange={e => setSelectedItemName(e.target.value)}>
                <option value="">-- Select Product --</option>
                {products.map((p, idx) => (
                  <option key={idx} value={p.itemName}>{p.itemName} ({p.unitPrice}฿)</option>
                ))}
              </select>
            </div>
          ) : (
            <>
              <div className="flex-col">
                <label>Item Name:</label>
                <input type="text" placeholder="e.g. Service Charge" value={customName} onChange={e => setCustomName(e.target.value)} />
              </div>
              <div className="flex-col">
                <label>Category:</label>
                <input type="text" placeholder="e.g. Service" value={customCategory} onChange={e => setCustomCategory(e.target.value)} />
              </div>
              <div className="flex-col">
                <label>Unit Price:</label>
                <input type="number" placeholder="0" value={customPrice} onChange={e => setCustomPrice(e.target.value)} />
              </div>
            </>
          )}

          <div className="flex-col" style={{ maxWidth: '100px' }}>
            <label>Qty:</label>
            <input type="number" min="1" value={qty} onChange={e => setQty(e.target.value)} />
          </div>

          <div className="flex-col">
            <label>Date:</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} />
          </div>
        </div>

        <div style={{ 
          marginTop: '25px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          backgroundColor: '#f8f9fa', 
          padding: '20px 30px', 
          borderRadius: '12px' 
        }}>

          <div style={{ 
            display: 'flex', 
            alignItems: 'baseline', 
            gap: '10px', 
            fontSize: '1.2rem', 
            fontWeight: 'bold', 
            color: '#333' 
          }}>
            <span>Total:</span>
            <span style={{ color: '#11998e', fontSize: '1.8rem' }}>
              {totalPrice.toLocaleString()} ฿
            </span>
          </div>

          <button 
            onClick={handleSave} 
            className="btn-success"
            style={{ width: 'auto', paddingLeft: '30px', paddingRight: '30px' }}
          >
            <CheckCircle size={20} /> Confirm Sale
          </button>

        </div>
      </div>

      <div className="card">
        <h3>Transaction History</h3>
        <table>
          <thead>
            <tr style={{ backgroundColor: '#f1f3f5', color: '#555' }}>
              <th>Date</th>
              <th>Item Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr><td colSpan="7" style={{ textAlign: 'center', padding: '30px', color: '#999' }}>No records found</td></tr>
            ) : (
              transactions.map(t => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td><strong>{t.itemName}</strong></td>
                  <td><span style={{ padding: '4px 10px', borderRadius: '12px', backgroundColor: '#e2e6ea', fontSize: '0.85rem', color: '#555' }}>{t.category}</span></td>
                  <td>{t.unitPrice}</td>
                  <td>{t.quantity}</td>
                  <td style={{ fontWeight: 'bold', color: '#11998e' }}>{t.totalPrice}</td>
                  <td>
                    <button onClick={() => handleDelete(t.id)} className="btn-danger">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}