import React from 'react'
import { useNavigate } from "react-router-dom"


const MealList = ({meal}) => {
  const navigate = useNavigate() 
  console.log(typeof meal)


const meallist = meal.map((food, index) => {
    const  viewMeals = () => {
  navigate('/mealDetails', {state: food})
}
      return (
       <div className="meal-card" key={index}>


      <img src={food.image} width={320} height={160}/>
      <h2>{food.name}</h2>
      <p>{food.cookTime} mins</p>
      <p><span>{food.description}</span></p>
      <p><span className="date">Cooking difficulty: {food.difficulty}</span></p>
      <p>No. of extra ingredients: {food.missingCount} </p>
      <button className='button' onClick={viewMeals}>View Meal</button>
      
      </div>
     )
    })
    console.log(meallist)
    return (
      <div>
    <h1>Top Recommendation</h1>
    <div className='mealContainer'>
      {meallist}
      </div>
      </div>
    )



}



export default MealList