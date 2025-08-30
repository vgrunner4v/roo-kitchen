import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import recipesData from '../data/recipes.json'
import '../App.css'

// Define the recipe type
type Recipe = {
  id: number
  title: string
  description: string
  category: string
  totalTime: string
  servings: number
  ingredients: string[]
  steps: string[]
  thumbnail: string
  hero: string
}

function RecipeDetail() {
  const { id } = useParams<{ id: string }>()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if id exists
    if (!id) {
      setLoading(false)
      return
    }
    
    // Find the recipe by ID
    const foundRecipe = recipesData.find(recipe => recipe.id === parseInt(id))
    setRecipe(foundRecipe || null)
    setLoading(false)
  }, [id])

  if (loading) {
    return <div className="recipe-detail">Loading...</div>
  }

  if (!recipe) {
    return <div className="recipe-detail">Recipe not found</div>
  }

  return (
    <div className="recipe-detail">
      <div className="recipe-hero">
        <img src={recipe.hero} alt={recipe.title} />
      </div>
      
      <div className="recipe-content">
        <h1>{recipe.title}</h1>
        <p className="recipe-description">{recipe.description}</p>
        
        <div className="recipe-meta">
          <div className="meta-item">
            <span className="meta-label">Category:</span>
            <span className="meta-value">{recipe.category}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Total Time:</span>
            <span className="meta-value">{recipe.totalTime}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Servings:</span>
            <span className="meta-value">{recipe.servings}</span>
          </div>
        </div>
        
        <div className="recipe-section">
          <h2>Ingredients</h2>
          <ul className="ingredients-list">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>
        
        <div className="recipe-section">
          <h2>Instructions</h2>
          <ol className="instructions-list">
            {recipe.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

export default RecipeDetail