import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import './App.css'
import App from './App.jsx'
import MealsPage from "./mealsPage.jsx"
import MealDetails from './mealDetails.jsx'
import { StrictMode } from 'react'


export function PageRoutes(params) {
 return (
<StrictMode>
 <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/mealsPage" element={<MealsPage />} />
        <Route path="/mealDetails" element={<MealDetails />} />

      </Routes>
    </BrowserRouter>
</StrictMode>
    )
}

createRoot(document.getElementById('root')).render(
<PageRoutes/>
)





