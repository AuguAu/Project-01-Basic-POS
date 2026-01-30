import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [filterType, setFilterType] = useState('all'); 

  useEffect(() => {
    document.title = "Dashboard : POS SYSTEM";
    const savedData = localStorage.getItem('pos_transactions');
    if (savedData) setTransactions(JSON.parse(savedData));
  }, []);

  const getFilteredTransactions = () => {
    if (filterType === 'all') return transactions;
    
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()); 
    
    return transactions.filter(t => {
      const tDate = new Date(t.date);
      if (filterType === 'daily') {
        return tDate.toDateString() === today.toDateString();
      }
      if (filterType === 'monthly') {
        return tDate.getMonth() === now.getMonth() && tDate.getFullYear() === now.getFullYear();
      }
      return true;
    });
  };

  const filteredData = getFilteredTransactions();
  
  const totalSales = filteredData.reduce((sum, t) => sum + t.totalPrice, 0);

  const categoryData = [];
  const categoryMap = {};
  filteredData.forEach(t => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.totalPrice;
  });
  for (const [key, value] of Object.entries(categoryMap)) {
    categoryData.push({ name: key, value: value });
  }

  const itemSalesMap = {};
  filteredData.forEach(t => {
    itemSalesMap[t.itemName] = (itemSalesMap[t.itemName] || 0) + t.quantity;
  });
  const top5Items = Object.entries(itemSalesMap)
    .map(([name, qty]) => ({ name, qty }))
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 5);

  const dateMap = {};
  filteredData.forEach(t => {
    dateMap[t.date] = (dateMap[t.date] || 0) + t.totalPrice;
  });
  const trendData = Object.entries(dateMap)
    .map(([date, total]) => ({ date, total }))
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Dashboard</h2>
        <select style={{ width: '200px' }} value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option value="all">All Time</option>
          <option value="daily">Today</option>
          <option value="monthly">This Month</option>
        </select>
      </div>

      <div className="card" style={{ textAlign: 'center', backgroundColor: '#e3f2fd' }}>
        <h3>Total Sales ({filterType})</h3>
        <h1 style={{ color: '#1565c0', fontSize: '3rem', margin: 0 }}>
          {totalSales.toLocaleString()} ฿
        </h1>
      </div>

      <div className="flex-row">
        <div className="flex-col card">
          <h3>Sales Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="total" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-col card">
          <h3>Sales by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3>Top 5 Best Selling Items (Quantity)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={top5Items} layout="vertical">
             <CartesianGrid strokeDasharray="3 3" />
             <XAxis type="number" />
             <YAxis type="category" dataKey="name" width={150} />
             <Tooltip />
             <Bar dataKey="qty" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}