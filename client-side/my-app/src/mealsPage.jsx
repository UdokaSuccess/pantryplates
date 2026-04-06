import { useState } from 'react'
import { useEffect } from 'react'
import MealList from './meallist'
import Spinner from './spinner'
import { useLocation } from 'react-router-dom'


const MealsPage = () =>{
const [load, setLoading] = useState(true)

const [meals, setMeals] = useState([])

const parsedMeals = useLocation()
const foodData = parsedMeals.state 

const foodarray = foodData.meals

useEffect(() => {
    const fetchData = () => {
    setMeals(foodarray)
    setLoading(false)      
    }
      fetchData() 
        }, [])


return load ? <Spinner /> : <MealList meal={meals} />


}



export default MealsPage