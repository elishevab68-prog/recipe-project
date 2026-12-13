const express = require('express');
const { auth } = require('../middlewares/auth.middleware');
const checkPermission = require('../middlewares/permission');

const router = express.Router();

const {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  deleteRecipe,
  updateRecipe,
  searchRecipes,
  updateRecipeIngredients,
  getRecipesByUser
} = require('../controllers/recipeController');

const { validate } = require('../middlewares/recipes.middleware');
const {
  recipeValidationSchema,
  searchRecipeSchema,
  updateIngredientsSchema
} = require('../validations/recipeValidation');

router.get('/search', validate(searchRecipeSchema, 'query'), searchRecipes);
router.get('/user', auth, getRecipesByUser);

router.get('/', getAllRecipes);
router.post('/', auth, validate(recipeValidationSchema, 'body'), createRecipe);

router.patch(
  '/:id/ingredients',
  auth,
  checkPermission(['admin']),
  validate(updateIngredientsSchema, 'body'),
  updateRecipeIngredients
);

router.get('/:id', getRecipeById);

router.put(
  '/:id',
  auth,
  checkPermission(['admin']),
  validate(recipeValidationSchema, 'body'),
  updateRecipe
);

router.delete('/:id', auth, checkPermission(['admin']), deleteRecipe);

module.exports = router;