
import { useState }  from 'react';
import ToDo from './components/ToDo.jsx';

const App = () => {

  const [text, setText] = useState("")
  return (
    <div>
      <ToDo text={text} setText={setText} />
    </div>
  )
}

export default App