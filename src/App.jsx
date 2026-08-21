import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Categorysection from './components/Categorysection';

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => setData(data));
  }, []);

  return (
    <div>
      <Navbar/>
      <Categorysection title="Erkaklar kiyimi" category="men's clothing" products={data} />
      <Categorysection title="Ayollar kiyimi" category="women's clothing" products={data} />
      <Categorysection title="Texnika" category="electronics" products={data} />
      <Categorysection title="Zargarlik buyumlari" category="jewelery" products={data} />
    </div>
  );
}

export default App;