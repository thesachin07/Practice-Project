import { useState } from "react";
import Counter from "./components/counter.jsx";
import Textbox from "./components/textbox.jsx";
import Stopwatch from "./components/stopwatch.jsx";
import ToggleButton from "./components/toggleButton.jsx";
import Card from "./components/Card.jsx";
import Child1 from "./components/child1.jsx";
import Child2 from "./components/child2.jsx";
import ToggleSwitch from "./components/ToggleSwitch.jsx";

function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("")
  const [isOn, setIsOn] = useState(false);
  function handleIncrement() {
    setCount((count) => Math.min(100, count + 1));
  }
  return (
    <>
      <Counter />
      <Textbox />
      <Stopwatch />
      <ToggleButton />
      <div className="flex justify-around items-baseline gap-5 m-15">       <Card
          title="Noah Thomson"
          text="A UI Designer who builds beautiful and functional UI"
          like={10}
          post={5}
          view={100}
          count={count}
          handleIncrement={handleIncrement}
        />
        <Card
          title="Carls Johnson"
          text="A UI Developer who builds beautiful and functional Components"
          like={10000}
          post={500}
          view={100}
          count={count}
          handleIncrement={handleIncrement}
        />

     
      </div>

<div className="flex flex-col items-center justify-center  gap-4">
         <Child1 text={text} setText={setText} />
        <Child2 text={text}/>
        </div>

 <div className="flex flex-col items-center justify-center gap-3 m-10">
      <ToggleSwitch isOn={isOn} setIsOn={setIsOn} />
      <p>State in App.jsx: {isOn ? "ON" : "OFF"}</p>
    </div>
    </>
)}

export default App;
