import React from 'react'

const RecipeCard = ({meals : {strMealThumb,strMeal, strInstructions}}) => {
  return (
   <div className ="recipe-card">
      <img src={strMealThumb} alt ={strMealThumb}/>
     <div className = "mt-4">
        <h3>{strMeal}</h3>
        <div className='content'>
            <div className='rating'>
                {/* <p>{strInstructions}</p> */}
            </div>
            
            <p className='year'>
               
            </p>
        </div>
     </div>
    </div>
  )
}

export default RecipeCard
