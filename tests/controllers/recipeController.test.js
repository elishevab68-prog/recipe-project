const { beforeEach, describe, expect, it, vi } = require('vitest');

vi.mock('../../models/recipes', () => ({
  default: {
    find: vi.fn(),
    create: vi.fn(),
    findById: vi.fn(),
    findByIdAndUpdate: vi.fn(),
    findByIdAndDelete: vi.fn(),
  },
}));

const Recipe = require('../../models/recipes').default;
const {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  searchRecipes,
} = require('../../controllers/recipeController');

const populatedQuery = (result) => ({
  populate: vi.fn().mockResolvedValue(result),
});

const recipeId = '507f1f77bcf86cd799439011';

describe('recipeController', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns all recipes', async () => {
    const recipes = [{ Name: 'Pasta' }];
    const query = populatedQuery(recipes);
    Recipe.find.mockReturnValue(query);
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() };

    await getAllRecipes({}, res, vi.fn());

    expect(Recipe.find).toHaveBeenCalledWith();
    expect(query.populate).toHaveBeenCalledWith('CreateBy', 'UserName Email');
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(recipes);
  });

  it('creates a recipe from the request body', async () => {
    const data = {
      Name: 'Pasta',
      Description: 'Simple pasta',
      Ingredients: [{ name: 'Pasta', amount: 200, unit: 'g' }],
      PrepTime: 20,
      Category: 'עיקרי',
      CreateBy: recipeId,
      Image: '',
    };
    const createdRecipe = { _id: recipeId, ...data };
    Recipe.create.mockResolvedValue(createdRecipe);
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() };
    const next = vi.fn();

    await createRecipe({ body: data }, res, next);

    expect(Recipe.create).toHaveBeenCalledWith(data);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(createdRecipe);
    expect(next).not.toHaveBeenCalled();
  });

  it('returns a recipe by valid id', async () => {
    const recipe = { _id: recipeId, Name: 'Pasta' };
    const query = populatedQuery(recipe);
    Recipe.findById.mockReturnValue(query);
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() };
    const next = vi.fn();

    await getRecipeById({ params: { id: recipeId } }, res, next);

    expect(Recipe.findById).toHaveBeenCalledWith(recipeId);
    expect(query.populate).toHaveBeenCalledWith('CreateBy', 'UserName Email');
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(recipe);
    expect(next).not.toHaveBeenCalled();
  });

  it('passes a not-found error to next for an invalid id', async () => {
    const next = vi.fn();

    await getRecipeById({ params: { id: 'invalid-id' } }, {}, next);

    expect(Recipe.findById).not.toHaveBeenCalled();
    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({ message: 'recipe not found', status: 404 })
    );
  });

  it('passes a not-found error to next when the recipe does not exist', async () => {
    const query = populatedQuery(null);
    Recipe.findById.mockReturnValue(query);
    const next = vi.fn();

    await getRecipeById({ params: { id: recipeId } }, {}, next);

    expect(Recipe.findById).toHaveBeenCalledWith(recipeId);
    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({ message: 'recipe not found', status: 404 })
    );
  });

  it('searches recipes by name and category', async () => {
    const recipes = [{ Name: 'Pasta', Category: 'עיקרי' }];
    const query = populatedQuery(recipes);
    Recipe.find.mockReturnValue(query);
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() };

    await searchRecipes({ query: { name: 'pasta', category: 'עיקרי' } }, res, vi.fn());

    expect(Recipe.find).toHaveBeenCalledWith({
      Name: { $regex: 'pasta', $options: 'i' },
      Category: 'עיקרי',
    });
    expect(query.populate).toHaveBeenCalledWith('CreateBy', 'UserName Email');
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(recipes);
  });

  it('updates an existing recipe', async () => {
    const data = { Name: 'Updated Pasta' };
    const updatedRecipe = { _id: recipeId, ...data };
    Recipe.findByIdAndUpdate.mockResolvedValue(updatedRecipe);
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() };

    await updateRecipe({ params: { id: recipeId }, body: data }, res, vi.fn());

    expect(Recipe.findByIdAndUpdate).toHaveBeenCalledWith(
      recipeId,
      { $set: data },
      { new: true, runValidators: true }
    );
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(updatedRecipe);
  });

  it('passes a not-found error to next when an update target does not exist', async () => {
    Recipe.findByIdAndUpdate.mockResolvedValue(null);
    const next = vi.fn();

    await updateRecipe({ params: { id: recipeId }, body: {} }, {}, next);

    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({ message: 'recipe not found', status: 404 })
    );
  });

  it('deletes an existing recipe', async () => {
    const deletedRecipe = { _id: recipeId, Name: 'Pasta' };
    Recipe.findByIdAndDelete.mockResolvedValue(deletedRecipe);
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() };

    await deleteRecipe({ params: { id: recipeId } }, res, vi.fn());

    expect(Recipe.findByIdAndDelete).toHaveBeenCalledWith(recipeId);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Recipe deleted successfully',
      deletedRecipe,
    });
  });

  it('passes a not-found error to next when a delete target does not exist', async () => {
    Recipe.findByIdAndDelete.mockResolvedValue(null);
    const next = vi.fn();

    await deleteRecipe({ params: { id: recipeId } }, {}, next);

    expect(next).toHaveBeenCalledWith(
      expect.objectContaining({ message: 'recipe not found', status: 404 })
    );
  });
});
