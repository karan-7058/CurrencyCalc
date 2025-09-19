import { useState } from 'react'
import useCurrencyInfo from './hooks/useCurrencyInfo'
import InputBox from './components/InputBox'



function App() {
    const [amount ,setAmount]= useState(0);
    const [from , setFrom]=useState("usd");
    const [to , setTo]=useState("inr");

    const [convertedAmount , setConvertedAmount]= useState(0);

    const currencyInfo= useCurrencyInfo(from);

    const options= Object.keys(currencyInfo);

    const swap=()=>{
      setFrom(to);
      setTo(from);
      setConvertedAmount(amount);
      setAmount(convertedAmount);

    }
    
    const convert=()=>{
      setConvertedAmount(amount * currencyInfo[to]);
    }



  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center gap-5 p-3"
          style={{
            backgroundImage: `url(https://images.pexels.com/photos/210600/pexels-photo-210600.jpeg) `,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
    >
      <h1 className="text-3xl font-bold text-gray-100 mb-5">Currency Converter</h1>
      <div className="max-w-md w-full bg-white p-5 rounded-lg shadow">
        <InputBox
            
          label="Amount"
          amount={amount}
          onAmountChange={setAmount}
          currencyOptions={options}
          onCurrencyChange={setFrom}
          selectCurrency={from}
        />
        <div className="flex justify-center my-3">
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            onClick={swap}
          >
            Swap
          </button>
        </div>
        <InputBox
          label="Converted Amount"
          amount={convertedAmount}
          currencyOptions={options}
          onCurrencyChange={setTo}
          selectCurrency={to}
          amountDisable={true}
        />
        <div className="flex justify-center mt-3">
          <button
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
            onClick={convert}
          >
            Convert
          </button>
        </div>
      </div>
    </div>    
  )
}

export default App
