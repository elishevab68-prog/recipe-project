import { describe, it, expect } from 'vitest';
const { recipeValidationSchema } = require('../../validations/recipeValidation');

describe('recipeValidationSchema', () => {

    it('should accept valid recipe data', () => {
        const recipe = {
            Name: 'Chocolate Cake',
            Description: 'A delicious cake',
            Ingredients: ['Flour', 'Sugar', 'Chocolate'],
            PrepTime: 45,
            Category: 'Dessert',
            Image: 'cake.jpg'
        };

        const { error } = recipeValidationSchema.validate(recipe);

        expect(error).toBeUndefined();
    });

    it('should accept recipe without optional Image', () => {
        const recipe = {
            Name: 'Chocolate Cake',
            Description: 'A delicious cake',
            Ingredients: ['Flour', 'Sugar'],
            PrepTime: 45,
            Category: 'Dessert'
        };

        const { error } = recipeValidationSchema.validate(recipe);

        expect(error).toBeUndefined();
    });

    it('should reject missing recipe Name', () => {
        const recipe = {
            Description: 'A delicious cake',
            Ingredients: ['Flour', 'Sugar'],
            PrepTime: 45,
            Category: 'Dessert'
        };

        const { error } = recipeValidationSchema.validate(recipe);

        expect(error).toBeDefined();
    });

    it('should reject Ingredients that are not an array of strings', () => {
        const recipe = {
            Name: 'Chocolate Cake',
            Description: 'A delicious cake',
            Ingredients: [123, 'Sugar'],
            PrepTime: 45,
            Category: 'Dessert'
        };

        const { error } = recipeValidationSchema.validate(recipe);

        expect(error).toBeDefined();
    });

    it('should reject PrepTime that is not a number', () => {
        const recipe = {
            Name: 'Chocolate Cake',
            Description: 'A delicious cake',
            Ingredients: ['Flour', 'Sugar'],
            PrepTime: 'forty five',
            Category: 'Dessert'
        };

        const { error } = recipeValidationSchema.validate(recipe);

        expect(error).toBeDefined();
    });

});