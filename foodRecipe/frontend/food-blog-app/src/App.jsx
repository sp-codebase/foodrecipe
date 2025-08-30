import React from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from './pages/Home'
import MainNavigation from './components/MainNavigation'
import axios from 'axios'
import AddFoodRecipe from './pages/AddFoodRecipe'
import EditRecipe from './pages/EditRecipe'
import RecipeDetails from './pages/RecipeDetails'

// Use VITE environment variable for API base URL
const API_BASE_URL = import.meta.env.VITE_API_URL

const getAllRecipes = async () => {
  try {
    const res = await axios.get(`${API_BASE_URL}/recipe`)
    return res.data
  } catch (error) {
    console.error("Failed to fetch all recipes:", error)
    return []
  }
}

const getMyRecipes = async () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"))
    const allRecipes = await getAllRecipes()
    return allRecipes.filter(item => item.createdBy === user?._id)
  } catch (error) {
    console.error("Failed to fetch my recipes:", error)
    return []
  }
}

const getFavRecipes = () => {
  try {
    return JSON.parse(localStorage.getItem("fav")) || []
  } catch (error) {
    console.error("Failed to fetch favorite recipes:", error)
    return []
  }
}

const getRecipe = async ({ params }) => {
  try {
    const resRecipe = await axios.get(`${API_BASE_URL}/recipe/${params.id}`)
    let recipe = resRecipe.data

    const resUser = await axios.get(`${API_BASE_URL}/user/${recipe.createdBy}`)
    recipe = { ...recipe, email: resUser.data.email }

    return recipe
  } catch (error) {
    console.error("Failed to fetch recipe details:", error)
    return null
  }
}

const router = createBrowserRouter([
  {
    path: "/", element: <MainNavigation />, children: [
      { path: "/", element: <Home />, loader: getAllRecipes },
      { path: "/myRecipe", element: <Home />, loader: getMyRecipes },
      { path: "/favRecipe", element: <Home />, loader: getFavRecipes },
      { path: "/addRecipe", element: <AddFoodRecipe /> },
      { path: "/editRecipe/:id", element: <EditRecipe /> },
      { path: "/recipe/:id", element: <RecipeDetails />, loader: getRecipe }
    ]
  }
])

export default function App() {
  return (
    <RouterProvider router={router}></RouterProvider>
  )
}
