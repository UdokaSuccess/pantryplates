import { useState } from "react"
import TagInput from "./taginput"
import { useNavigate } from "react-router-dom"
 

function App() {
  const [tag, setTag] = useState([])
   const navigate = useNavigate()

const submit = async () => {

try {
  if(tag.length === 0 ){
console.log('error')
} 
else{ 
  console.log(tag)
  const response = await fetch('http://localhost:3000/findmeals', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ingredients: tag})
  })
 const data = await response.json() 
 console.log(data)

  navigate('/mealsPage', {state: {meals:data}})
}
} catch (error) {
  console.log('catch error', error)
}

}
  return (
    <div className='home-page'>
      <div className="sidebar">
      <div className="sidebar-top">
        <span className="sidebar-dot"></span>
        <h2>PantryPlates</h2>
      </div>

      <nav className="sidebar-nav">
        <ul>
          <li className="active">Home</li>
          <li>Saved meals</li>
          <li>Shopping list</li>
        </ul>
      </nav>

      <div className="sidebar-tip">
        <p>Pro- tip: Start with 3-5 ingredients for more tailored ideas.</p>
      </div>
    </div>

   <div className='add-ingredient'>
      <h1>What ingredients do you have?</h1> 
      <p> Include staples like  salt, pepper, oil etc.</p>
      <TagInput tags={tag} setTags={setTag} />
      <button className="submit" onClick={submit}>Find meals</button>
    </div>

    </div>
  )
}


export default App
