import { useState, useMemo } from 'react'
import { Link } from 'react-router'
import recipesData from '../data/recipes.json'
import '../App.css'

function Recipes() {
  const [searchTerm, setSearchTerm] = useState('')

  // Filter recipes based on search term
  const filteredRecipes = useMemo(() => {
    if (!searchTerm) return recipesData
    
    return recipesData.filter(recipe => 
      recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipe.ingredients.some(ingredient => 
        ingredient.toLowerCase().includes(searchTerm.toLowerCase())
      )
    )
  }, [searchTerm])

  return (
    <div className="recipes">
      <h1>All Recipes</h1>
      
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by title or ingredient..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
      
      <div className="recipe-grid">
        {filteredRecipes.map(recipe => (
          <div key={recipe.id} className="recipe-card">
            <img src={recipe.thumbnail} alt={recipe.title} />
            <div className="recipe-card-content">
              <h3>{recipe.title}</h3>
              <p className="recipe-category">{recipe.category}</p>
              <p>{recipe.description}</p>
              <div className="recipe-meta">
                <span>⏱️ {recipe.totalTime}</span>
                <span>🍽️ Serves {recipe.servings}</span>
              </div>
              <Link to={`/recipes/${recipe.id}`} className="btn">View Recipe</Link>
            </div>
          </div>
        ))}
      </div>
      
      {filteredRecipes.length === 0 && (
        <div className="no-results">
          <p>No recipes found matching your search.</p>
        </div>
      )}
    </div>
  )
}

export default Recipes