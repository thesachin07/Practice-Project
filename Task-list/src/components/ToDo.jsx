export default function ToDo({ text, setText }) {
    return (
        <section>
            <header><h1> ToDo List</h1></header>
             
             <input 
                 type="text" 
                 placeholder="Enter your task" 
                 value={text}
                 onChange={(e) => setText(e.target.value)
                 }
                 {   console.log(e.target.value)}
             />
             
             <button type="submit" onClick={(e) => {
                 e.preventDefault();
             }}> Add Task </button>

        </section>
       
        
    )
}