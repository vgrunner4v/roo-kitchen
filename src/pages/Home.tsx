import { Link } from 'react-router'
import '../App.css'

function Home() {
  // Featured recipes (first 3 from our data)
  const featuredRecipes = [
    {
      id: 1,
      title: "Vegetable Stir Fry",
      description: "A quick and healthy vegetable stir fry with tofu and soy sauce.",
      thumbnail: "/images/vegetarian-thumbnail.jpg"
    },
    {
      id: 2,
      title: "Classic Beef Burger",
      description: "Juicy beef burgers with fresh toppings and homemade sauce.",
      thumbnail: "/images/meat-thumbnail.jpg"
    },
    {
      id: 3,
      title: "Berry Smoothie Bowl",
      description: "A refreshing smoothie bowl topped with fresh fruits and granola.",
      thumbnail: "/images/breakfast-thumbnail.jpg"
    }
  ]

  return (
    <div className="home">
      <div className="hero">
        <img src="/images/logo.png" alt="RooKitchen Logo" className="hero-logo" />
        <h1>Welcome to RooKitchen</h1>
        <p>Delicious recipes for every occasion</p>
      </div>
      
      <section className="featured-recipes">
        <h2>Featured Recipes</h2>
        <div className="recipe-grid">
          {featuredRecipes.map(recipe => (
            <div key={recipe.id} className="recipe-card">
              <img src={recipe.thumbnail} alt={recipe.title} />
              <div className="recipe-card-content">
                <h3>{recipe.title}</h3>
                <p>{recipe.description}</p>
                <Link to={`/recipes/${recipe.id}`} className="btn">View Recipe</Link>
              </div>
            </div>
          ))}
        </div>
        <div className="view-all-container">
          <Link to="/recipes" className="btn view-all-btn">View All Recipes</Link>
        </div>
      </section>
    </div>
  )
}

export default Home