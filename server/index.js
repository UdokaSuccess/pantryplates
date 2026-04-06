const express = require("express")
const mongoose = require('mongoose')
// const multer = require('multer')
const cors = require('cors')

const app = express()
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/pantry-plates');
    
app.get('/meals', async (req, res) => {
  try {
    const data = await Foodmodel.find()
    res.send(data)  
} catch (error) {
    console.error(500);
    } 
})

const ingredientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  synonyms: { type: [String], default: [] },
  quantity: { type: Number, required: true },
  unit: { type: String, required: true },
  optional: { type: Boolean, required: true }
}, { _id: false })

const instructionSchema = new mongoose.Schema({
  step: { type: Number, required: true },
  description: { type: String, required: true }
}, { _id: false })

const foodSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  region: { type: [String], default: [] },
  difficulty: { type: String, required: true },
  prepTime: { type: Number, required: true },
  cookTime: { type: Number, required: true },
  servings: { type: Number, required: true },
  image: { type: String, required: true },
  diet: { type: [String], default: [] },
  ingredients: { type: [ingredientSchema], required: true },
  instructions: { type: [instructionSchema], required: true },
  tags: { type: [String], default: [] }
})

const Foodmodel = mongoose.model ('Foodmodel', foodSchema)

app.post('/findmeals', async (req, res) => {  
    try {
        const data = req.body.ingredients
        console.log('User ingredients:', data)

        const findFood = await Foodmodel.find()

        // Step 1: Find meals that match at least one ingredient
        const matchedMeals = findFood.filter(meal =>
            meal.ingredients.some(ingredient =>
                data.includes(ingredient.name) ||
                ingredient.synonyms.some(syn => data.includes(syn))
            )
        )

        // Step 2: Compute missing ingredients for each matched meal
        const meals = matchedMeals.map(meal => {
            const missingIngredients = meal.ingredients.filter(ingredient =>
                !(
                    data.includes(ingredient.name) ||
                    ingredient.synonyms.some(syn => data.includes(syn))
                )
            )

            return {
                ...meal._doc,
                missingIngredients,
                missingCount: missingIngredients.length
            }
        })

        // Step 3: Sort meals by least missing ingredients
        meals.sort((a, b) => a.missingCount - b.missingCount)

        res.send(meals)

    } catch (error) {
        console.error(error)
        res.status(500).send({ error: 'Server error' })
    }
})


// app.post('/findmeals', async (req, res) => {  
//     try {
//     const data = req.body.ingredients
//     console.log(data)
//     const findFood = await Foodmodel.find()
//     const matchedMeals = findFood.filter(meal =>{

//       const filteredMeal = meal.ingredients.some(ingredient => data.includes(ingredient.name)  || ingredient.synonyms.some(syn => data.includes(syn)))

//       const missingIngredients = meal.ingredients.filter(element => {
//       return !data.includes(element.name) || !element.synonyms.some(syn => data.includes(syn))

//      })
//      const meals = [...meal._doc]
     
//      return {meals, missingIngredients}

//      })

    
    
    
     //   const filteredMeals = matchedMeals.map(element => {

    //  const missingIngredients = element.ingredients.filter(element => {
    //   return data.includes(element.name) || element.synonyms.some(syn => data.includes(syn))

    //  })
    // return missingIngredients;
    
    //  });



    //  const foodarray = [ matchedMeals, filteredMeals]

    //  console.log(foodarray)

    //  res.send(matchedMeals)
    // console.log(matchedMeals)

//     } 
//  catch (error) {

// }
// })


app.listen(3000, () => {
    console.log('connected')
})



