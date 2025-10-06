import { useEffect, useState } from 'react'
import axios from 'axios'

const CurrencyConverter = () => {
  const [base, setBase] = useState('USD')
  const [target, setTarget] = useState('VND')
  const [amount, setAmount] = useState(1)
  const [result, setResult] = useState<number | null>(null)

  useEffect(() => {
    if (!base || !target) return
    axios
      .get(`https://open.er-api.com/v6/latest/${base}`)
      .then(res => {
        const rate = res.data.rates[target]
        setResult(rate * amount)
      })
      .catch(err => console.error(err))
  }, [base, target, amount])

  return (
    <div>
      <h2>Ứng dụng Quy đổi tiền tệ</h2>
      <div>
        <input
          type="number"
          value={amount}
          onChange={e => setAmount(parseFloat(e.target.value))}
        />
        <input
          value={base}
          onChange={e => setBase(e.target.value.toUpperCase())}
          placeholder="Từ (VD: USD)"
        />
        <input
          value={target}
          onChange={e => setTarget(e.target.value.toUpperCase())}
          placeholder="Sang (VD: VND)"
        />
      </div>
      {result && (
        <p>
          {amount} {base} = {result.toFixed(2)} {target}
        </p>
      )}
    </div>
  )
}

export default CurrencyConverter
