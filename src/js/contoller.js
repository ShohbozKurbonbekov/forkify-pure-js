import * as model from './model';
const print = model.print;
import recipeView from './views/recipeView.js';

const controlRecipes = async () => {
  try {
    const id = window.location.hash.slice(1);

    if (!id) return;

    // Loading status
    recipeView.renderSpinner();
    // Fetch data
    await model.loadRecipe(id);

    // Render
    recipeView.render(model.state.recipe);
  } catch (error) {
    console.log('Error in fetching data: ', error);
    alert(error.message);
  }
};

['hashchange', 'load'].map(ev => window.addEventListener(ev, controlRecipes));
