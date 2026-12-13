import { describe, it, expect, vi } from 'vitest';

const treatError = require('../../middlewares/errorHandler');

describe('treatError middleware', () => {

    it('should return the error status and message', () => {
        const err = {
            status: 404,
            message: 'Recipe not found'
        };

        const req = {};
        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn()
        };
        const next = vi.fn();

        treatError(err, req, res, next);

        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.json).toHaveBeenCalledWith({
            message: 'Recipe not found'
        });
    });

    it('should return status 500 when error has no status', () => {
        const err = {
            message: 'Internal server error'
        };

        const req = {};
        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn()
        };
        const next = vi.fn();

        treatError(err, req, res, next);

        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith({
            message: 'Internal server error'
        });
    });

});