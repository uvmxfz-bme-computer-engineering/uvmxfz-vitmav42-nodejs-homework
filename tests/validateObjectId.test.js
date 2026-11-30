const validateObjectId = require('../middlewares/validateObjectId');

describe('validateObjectId middleware', () => {
    const call = (params) => {
        const res = { redirect: jest.fn() };
        const next = jest.fn();
        validateObjectId({ params }, res, next);
        return { res, next };
    };

    it('passes valid ObjectIds through', () => {
        const { res, next } = call({ id: '507f1f77bcf86cd799439011' });

        expect(next).toHaveBeenCalledTimes(1);
        expect(res.redirect).not.toHaveBeenCalled();
    });

    it.each(['not valid', undefined])('redirects to /admin when the id is %p', (id) => {
        const { res, next } = call({ id });

        expect(res.redirect).toHaveBeenCalledWith('/admin');
        expect(next).not.toHaveBeenCalled();
    });
});
