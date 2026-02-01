export const print = console.log;
export const state = {
  recipe: {},
  key: 'af862620-bf0c-416a-8048-fc321807f5c5',
};

export const loadRecipe = async id => {
  try {
    // fetching data
    const response = await fetch(
      `https://forkify-api.jonas.io/api/v2/recipes/${id}?key=${state.key}`,
    );
    const result = await response.json();

    if (!response.ok)
      throw new Error(`Sorry failed to fetch data ${response.status}`);

    const { recipe } = result.data;
    state.recipe = {
      id: recipe.id,
      title: recipe.title,
      image: recipe.image_url,
      publisher: recipe.publisher,
      sourceUrl: recipe.source_url,
      servings: recipe.servings,
      cookingTime: recipe.cooking_time,
      ingredients: recipe.ingredients,
    };
  } catch (error) {
    alert(error);
  }
};
