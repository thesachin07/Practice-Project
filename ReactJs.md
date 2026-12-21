# What is Lifting State Up in React?
React mein Lifting State Up ka matlab hai kisi state ko child component se uske common parent component mein move karna, taaki multiple child components us same state ko access aur update kar sakein.

Simple language mein:

Maan lo tumhare paas 2 child components hain:
- Input
- Preview
Tum chahte ho ki Input mein jo bhi type karo, woh Preview component mein bhi display ho.

Problem ye hai ki dono components alag hain. Dono ki apni independent state hai.

Toh inke beech data share kaise hoga?

Solution: State ko dono ke common parent mein lift kar do.

 Visula Represenation is:- 
 ![State lifting Up](./images/stateLiftingUp.jpeg)

 Ab dono components same state ke saath work karenge.
Code example
Step 1: Without lifting state up

```
function Input() {
  const [name, setName] = useState("");

  return (
    <input
      value={name}
      onChange={(e) => setName(e.target.value)}
    />
  );
}

function Preview() {
  const [name, setName] = useState("");

  return <h2>{name}</h2>;
}
```
Yahan problem kya hai?

Input aur Preview dono ki independent state hai.

Input mein Sachin type karoge toh Preview ko pata bhi nahi chalega.

Step 2: After lifting state up

Ab state ko parent component mein move kar dete hain.
```
function App() {
  const [name, setName] = useState("");

  return (
    <>
      <Input name={name} setName={setName} />
      <Preview name={name} />
    </>
  );
}

function Input({ name, setName }) {
  return (
    <input
      value={name}
      onChange={(e) => setName(e.target.value)}
    />
  );
}

function Preview({ name }) {
  return <h2>{name}</h2>;
}
```