import Header from './components/Header.jsx'
import Card from './components/Card.jsx'
import Lista from './components/Lista.jsx'
import Footer from './components/Footer.jsx'

function App() {
  const tecnologias = ['HTML', 'CSS', 'JavaScript', 'React']

  return (
    <>
      <Header />
      <Card titulo="HTML" texto="A estrutura da página." />
      <Card titulo="CSS" texto="O visual da página." />
      <Card titulo="JavaScript" texto="A lógica da página." />

      <h2>Tecnologias que estou estudando</h2>
      <Lista itens={tecnologias} />

      <Footer />
    </>
  )
}

export default App