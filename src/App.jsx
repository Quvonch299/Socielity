import React, { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [value, setValue] = useState(0);
  const [mathResult, setMathResult] = useState(0);
  const [history, setHistory] = useState([]);

  const incrementStep = () => setCount(prev => prev + 1);
  const decrementStep = () => setCount(prev => Math.max(prev - 1, 0));
  const resetStep = () => setCount(0);

  const addStepToValue = () => setValue(prev => prev + count);
  const subtractStepFromValue = () => setValue(prev => Math.max(prev - count, 0));
  const resetValue = () => setValue(0);
  const toggleValueSign = () => setValue(prev => prev * -1);

  const updateMath = (newResult) => {
    setMathResult(newResult);
    setHistory(prev => [newResult, ...prev].slice(0, 10));  
  }

  const add = () => updateMath(value + count);
  const subtract = () => updateMath(value - count);
  const multiply = () => updateMath(value * count);
  const divide = () => updateMath(count !== 0 ? value / count : 0);
  const square = () => updateMath(value ** 2);
  const cube = () => updateMath(value ** 3);
  const sqrt = () => updateMath(value >= 0 ? Math.sqrt(value) : 0);
  const factorial = () => {
    let fact = 1;
    for (let i = 1; i <= value; i++) fact *= i;
    updateMath(fact);
  }
  const clearMath = () => setMathResult(0);
  const deleteLastDigit = () => {
    const newMath = parseFloat(mathResult.toString().slice(0, -1));
    updateMath(isNaN(newMath) ? 0 : newMath);
  }

  return (
    <div className='bg-gradient-to-b from-yellow-400 via-orange-400 to-red-500 min-h-screen p-6 font-sans'>
      <h1 className='text-center text-5xl font-bold text-white mb-10 drop-shadow-lg'>Qiziqarli Matematika 🧮</h1>

      <div className='flex flex-col md:flex-row justify-around gap-10 mb-10'>
        <div className='card'>
          <h2 className='text-xl font-semibold mb-4'>Step: {count}</h2>
          <div className='flex flex-wrap justify-center gap-3'>
            <button onClick={incrementStep} className='btn-primary'>+ Step</button>
            <button onClick={decrementStep} className='btn-green'>- Step</button>
            <button onClick={resetStep} className='btn-green'>Reset</button>
          </div>
        </div>

        <div className='card'>
          <h2 className='text-xl font-semibold mb-4'>Value: {value}</h2>
          <div className='flex flex-wrap justify-center gap-3'>
            <button onClick={addStepToValue} className='btn-primary'>+ Step</button>
            <button onClick={subtractStepFromValue} className='btn-green'>- Step</button>
            <button onClick={resetValue} className='btn-green'>Reset</button>
            <button onClick={toggleValueSign} className='btn-yellow'>±</button>
          </div>
        </div>
      </div>

      <div className='flex justify-center mb-10'>
        <h2 className='bg-white text-3xl md:text-4xl p-6 w-80 text-center rounded-3xl shadow-lg drop-shadow-xl'>{mathResult}</h2>
      </div>

      <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-10'>
        <button onClick={add} className='btn-red border'>Add +</button>
        <button onClick={subtract} className='btn-red border'>Subtract -</button>
        <button onClick={multiply} className='btn-red border'>Multiply ×</button>
        <button onClick={divide} className='btn-red border'>Divide ÷</button>
        <button onClick={square} className='btn-purple border'>x²</button>
        <button onClick={cube} className='btn-purple border'>x³</button>
        <button onClick={sqrt} className='btn-purple border'>√x</button>
        <button onClick={factorial} className='btn-purple border'>n!</button>
        <button onClick={clearMath} className='btn-green col-span-2 border'>Clear All</button>
        <button onClick={deleteLastDigit} className='btn-yellow col-span-2 border'>Del Last</button>
      </div>

      <div className='bg-white rounded-3xl p-6 w-full max-w-md mx-auto shadow-lg'>
        <h3 className='text-xl font-semibold mb-4 text-center'>History (Last 10)</h3>
        <ul className='list-disc list-inside text-gray-700'>
          {history.map((h, idx) => <li key={idx}>{h}</li>)}
        </ul>
      </div>

      <style jsx>{`
        .card {
          background: white;
          padding: 1.5rem;
          border-radius: 2rem;
          box-shadow: 0 8px 20px rgba(0,0,0,0.25);
          text-align: center;
          width: 16rem;
        }
        .btn-primary { @apply p-3 bg-blue-600 text-white rounded-2xl font-semibold shadow-lg hover:bg-blue-700 transition duration-300; }
        .btn-green { @apply p-3 bg-green-500 text-white rounded-2xl font-semibold shadow-lg hover:bg-green-600 transition duration-300; }
        .btn-red { @apply p-3 bg-red-400 text-white rounded-2xl font-semibold shadow-lg hover:bg-red-500 transition duration-300; }
        .btn-yellow { @apply p-3 bg-yellow-400 text-black rounded-2xl font-semibold shadow-lg hover:bg-yellow-500 transition duration-300; }
        .btn-purple { @apply p-3 bg-purple-600 text-white rounded-2xl font-semibold shadow-lg hover:bg-purple-700 transition duration-300; }
      `}</style>
    </div>
  );
}
