import "../styles/App.css"

function App(props) {

  return(
    <>
    {props.children}
    <p className = "caja">Hola Mundo {props.nombre} {props.apell} y tengo {isNaN(props.edad) ? "sin edad conocida": props.edad+1}</p>
    </>
  )
}

export default App
