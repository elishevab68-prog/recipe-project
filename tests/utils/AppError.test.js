import { describe, it, expect } from 'vitest';
const AppError = require('../../utils/AppError');

describe('AppError', () => {
    it('should create an error with the given message and status', () => {
        const error = new AppError('User not found', 404);

        expect(error.message).toBe('User not found');
        expect(error.status).toBe(404);
        expect(error.name).toBe('AppError');
    });

    it('should be an instance of Error', () => {
        const error = new AppError('Something went wrong', 500);

        expect(error).toBeInstanceOf(Error);
    });
});