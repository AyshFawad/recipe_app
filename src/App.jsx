import Search from './Components/Search'
import './App.css'
import { useState, useEffect } from 'react'
import { useDebounce } from 'react-use';
import RecipeCard from './Components/RecipeCard';

const API_URL = import.meta.env.VITE_API_BASE_URL;
console.log(API_URL);
function App() {
  const [searchTerm,setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState('');
  const [recipeList, setRecipeList]= useState ([])
  const [isLoading, setIsLoading] = useState(false);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
   useDebounce(() => setDebouncedSearchTerm(searchTerm),1000, [searchTerm]);

  const fetchRecipes = async (debouncedSearchTerm)=>{

    setIsLoading(true);
    setErrorMessage('');
    try {
      const endpoint =`${API_URL}/search.php?s=${encodeURIComponent(debouncedSearchTerm)}`
      console.log(endpoint)
      const response = await fetch(endpoint);

       if (!response.ok){
        throw new Error ('Failed to fetch recipies')
       }
       const data = await response.json();
       if (data.Response === "False"){
        setErrorMessage(data.Error|| 'Failed to fetch recipes');
        setRecipeList ([]);
      }

      setRecipeList(data.meals || []);


    } catch (error) {
      console.error(`Error fetching recipe:${error}`);
      setErrorMessage('Error fetching movies. Please try again later');
    } finally {
      setIsLoading(false);
    }

  }
    useEffect(() => {
    fetchRecipes(debouncedSearchTerm);
  }, [debouncedSearchTerm]);
  return (
    <main>
      <div className='pattern' />
      <div className='wrapper'>
      <header>
        <img src="./hero-img.jpg" alt="hero image" />
        <h1>What's <span className='text-gradient'>Cooking</span></h1>
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
        <section className='all-recipes'>
        <ul>
           {recipeList.map((meals)=>(
                <RecipeCard key ={meals.idMeal} meals={meals}/>
        ))}
        </ul>
        </section>
       
      </header>
      </div>
    </main>
  )
}

export default App
