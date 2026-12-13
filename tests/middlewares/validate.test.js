import { describe, it, expect, vi } from 'vitest';

const { validate } = require('../../middlewares/recipes.middleware');

describe('validate middleware', () => {

    it('should call next when data is valid', () => {
        const schema = {
            validate: vi.fn().mockReturnValue({})
        };

        const req = {
            body: { name: 'David' }
        };

        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn()
        };

        const next = vi.fn();

        const middleware = validate(schema);

        middleware(req, res, next);

        expect(schema.validate).toHaveBeenCalledWith(req.body);
        expect(next).toHaveBeenCalled();
        expect(res.status).not.toHaveBeenCalled();
    });

    it('should return 400 when data is invalid', () => {
        const schema = {
            validate: vi.fn().mockReturnValue({
                error: {
                    details: [
                        { message: '"name" is required' }
                    ]
                }
            })
        };

        const req = {
            body: {}
        };

        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn()
        };

        const next = vi.fn();

        const middleware = validate(schema);

        middleware(req, res, next);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            message: 'Validation error',
            details: '"name" is required'
        });
        expect(next).not.toHaveBeenCalled();
    });

});