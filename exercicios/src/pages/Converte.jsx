import { useState } from 'react'

const COTACOES = {
  dolar: { nome: 'Dólar',  simbolo: '$',  cotacao: 5.40 },
  euro:  { nome: 'Euro',   simbolo: '€',  cotacao: 6.50 },
  libra: { nome: 'Libra',  simbolo: '£',  cotacao: 7.00 },
}

function Converte() {
  const [valorReais, setValorReais]             = useState('')
  const [moedaSelecionada, setMoedaSelecionada] = useState('dolar')
  const [resultado, setResultado]               = useState(null)
  const [erro, setErro] = useState('')                 

  function Converter() {
    const valor = parseFloat(valorReais)
    if (isNaN(valor) || valor <= 0) {
      setErro('Digite um valor em Reais válido e maior que zero.')
      setResultado(null)
      return
    }
    setErro('')
    const moeda = COTACOES[moedaSelecionada]
    setResultado({
      valorOriginal: valor,
      valorConvertido: valor / moeda.cotacao,
      moeda: moeda,
    })
  }

  function limpar() {
    setValorReais(''); setMoedaSelecionada('dolar')
    setResultado(null); setErro('')
  }

  return (

    <div style={{ maxWidth: '480px', margin: '40px auto', padding: '0 20px' }}>
      <h2>Conversor de Moedas</h2>
      <div>
        <label>Valor em Reais (R$):</label><br />
        <input
          type='number'
          placeholder='Ex: 1500.00'
          value={valorReais}
          onChange={(e) => setValorReais(e.target.value)}
        />
      </div>
      <div style={{ marginTop: '12px' }}>
        <label>Converter para:</label><br />
        <select
          value={moedaSelecionada}
          onChange={(e) => setMoedaSelecionada(e.target.value)}
        >
          <option value='dolar'>Dólar (US$) — R$ 5,40</option>
          <option value='euro'>Euro (€) — R$ 6,50</option>
          <option value='libra'>Libra (£) — R$ 7,00</option>
        </select>
      </div>
      <div style={{ marginTop: '16px' }}>

        <button onClick={Converter}>Converter</button>

        <button onClick={limpar} style={{ marginLeft: '10px' }}>Limpar</button>
      </div>
      {erro && <p style={{ color: 'red' }}>{erro}</p>}
      {resultado !== null && (
        <div style={{ background: '#e8f5e9', padding: '16px', marginTop: '16px' }}>
          <p>R$ {resultado.valorOriginal.toFixed(2)} ÷ {resultado.moeda.cotacao.toFixed(2)}</p>
          <h2>{resultado.moeda.simbolo} {resultado.valorConvertido.toFixed(2)}</h2>
          <p>{resultado.moeda.nome}</p>
        </div>
      )}
    </div>
  )
}
export default Converte
