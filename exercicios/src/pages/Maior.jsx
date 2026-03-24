import { useState } from 'react'

function Maior() {

const [n1, setN1] = useState('')
const [n2, setN2] = useState('')
const [n3, setN3] = useState('')

const [resultado, setResultado] = useState(null)
const [erro, setErro] = useState('')

function Calcular(){
    const num1 = parseFloat(n1)
    const num2 = parseFloat(n2)
    const num3 = parseFloat(n3)
    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
      setErro('Preencha os três campos com números válidos.')
      setResultado(null)
      return
    }
    setErro('')
    setResultado(Math.max(num1, num2, num3))
}

function limpar() {
    setN1(''); 
    setN2(''); 
    setN3('')
    setResultado(null); 
    setErro('')
}



  return (
    <div>
        <div>
            <label>Primeiro número:</label><br />
            <input type='number' 
            value={n1} onChange={(e) => setN1(e.target.value)} />
        </div>

        <div>
            <label>Segundo número:</label><br />
            <input type='number' 
            value={n2} onChange={(e) => setN2(e.target.value)} />
        </div>

        <div>
            <label>Terceiro número:</label><br />
            <input type='number' 
            value={n3} onChange={(e) => setN3(e.target.value)} />
        </div>
        <button onClick={Calcular}>Calcular</button>
        <button onClick={limpar} style={{ marginLeft: '10px' }}>Limpar</button>
        
        {erro && <p style={{ color: 'red' }}>{erro}</p>}
        
        {resultado !== null && (
        <div style={{ background: '#e8f5e9', padding: '16px', marginTop: '16px' }}>
          <p>O maior número é:</p>
          <h2>{resultado}</h2>
        </div>
      )
      }
    </div>
  )
}

export default Maior