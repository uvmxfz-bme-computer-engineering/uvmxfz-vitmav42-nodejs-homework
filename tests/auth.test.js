const auth = require('../middlewares/auth');

const run = (session) => {
    const res = { redirect: jest.fn() };
    const next = jest.fn();
    return auth({})({ session }, res, next).then(() => ({ res, next }));
};

describe('auth middleware', () => {
    it('lets logged in users through', async () => {
        const { res, next } = await run({ loggedIn: true });

        expect(next).toHaveBeenCalledTimes(1);
        expect(res.redirect).not.toHaveBeenCalled();
    });

    it.each([undefined, false, 'yes', 1])('redirects to /login when loggedIn is %p', async (loggedIn) => {
        const { res, next } = await run({ loggedIn });

        expect(res.redirect).toHaveBeenCalledWith('/login');
        expect(next).not.toHaveBeenCalled();
    });

    it('passes session errors to next', async () => {
        const error = new Error('session missing');
        const req = {
            get session() {
                throw error;
            },
        };
        const res = { redirect: jest.fn() };
        const next = jest.fn();

        await auth({})(req, res, next);

        expect(next).toHaveBeenCalledWith(error);
        expect(res.redirect).not.toHaveBeenCalled();
    });
});
