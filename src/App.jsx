import 'bootstrap/dist/css/bootstrap.min.css'
import '@popperjs/core/dist/cjs/popper.js'
import 'bootstrap/dist/js/bootstrap.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'
import Aluno from './componentes/Aluno'

function App(){
  return(

    <div>
      <h1>Alunos</h1>
      <Aluno />
  
    </div>
  );
}

export default App;