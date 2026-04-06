import React from 'react'
import { useLocation } from 'react-router-dom'


const MealDetails = () => {
    const clickedMeal = useLocation()
    const food = clickedMeal.state

    return((
       <div className="meal-card">
      <img src={food.image} width={320} height={160}/>
      <h2>{food.name}</h2>
      <p>{food.cookTime} mins</p>
      <p><span>{food.description}</span></p>
      <p><span className="date">Cooking difficulty: {food.difficulty}</span></p>
      <p>No. of extra ingredients: {food.missingCount}</p>
      <div>
                <h2>Ingredients</h2>
              <ol>
        {food.ingredients.map((ing, i) =>{
        return(
  
          <li key={i}>{ing.name}</li>
        )
      })
      }
              </ol>
      </div>
            <div>
                <h2>Recipe</h2>
              <ol>
        {food.instructions.map((ing, i) =>{
        return(
  
          <li key={i}>{ing.description}</li>
        )
      })
      }
              </ol>

              <button>Generate shopping list</button>
      </div>
        </div>
     )) 
        
}

export default MealDetails