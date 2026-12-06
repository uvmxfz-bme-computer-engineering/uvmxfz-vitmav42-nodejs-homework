const login = require("../middlewares/login");

describe("login middleware", () => {
  const createRes = () => {
    const res = {
      locals: {},
      redirect: jest.fn(),
      render: jest.fn(),
      status: jest.fn(),
    };
    res.status.mockReturnValue(res);
    return res;
  };

  const createSession = () => ({
    loggedIn: undefined,
    save: jest.fn((cb) => cb()),
  });

  afterEach(() => {
    delete process.env.ADMIN_PASSWORD;
  });

  it("logs in with the default password", async () => {
    const req = { body: { password: "admin123" }, session: createSession() };
    const res = createRes();
    const next = jest.fn();

    await login({})(req, res, next);

    expect(req.session.loggedIn).toBe(true);
    expect(req.session.save).toHaveBeenCalledTimes(1);
    expect(res.redirect).toHaveBeenCalledWith("/admin");
    expect(next).not.toHaveBeenCalled();
  });

  it("accepts the ADMIN_PASSWORD override", async () => {
    process.env.ADMIN_PASSWORD = "s3cret";
    const req = { body: { password: "s3cret" }, session: createSession() };
    const res = createRes();

    await login({})(req, res, jest.fn());

    expect(req.session.loggedIn).toBe(true);
    expect(res.redirect).toHaveBeenCalledWith("/admin");
  });

  it("rejects a wrong password", async () => {
    const req = { body: { password: "wrong" }, session: createSession() };
    const res = createRes();
    const next = jest.fn();

    await login({})(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.render).toHaveBeenCalledWith("login", res.locals);
    expect(res.locals.error).toBe("Wrong password.");
    expect(req.session.loggedIn).toBeUndefined();
    expect(next).not.toHaveBeenCalled();
  });

  it("rejects passwords that are not strings", async () => {
    const req = { body: { password: 123456 }, session: createSession() };
    const res = createRes();

    await login({})(req, res, jest.fn());

    expect(res.status).toHaveBeenCalledWith(401);
    expect(req.session.loggedIn).toBeUndefined();
  });

  it("passes session save errors to next", async () => {
    const error = new Error("save failed");
    const session = { loggedIn: undefined, save: jest.fn((cb) => cb(error)) };
    const req = { body: { password: "admin123" }, session };
    const res = createRes();
    const next = jest.fn();

    await login({})(req, res, next);

    expect(req.session.loggedIn).toBe(true);
    expect(next).toHaveBeenCalledWith(error);
    expect(res.redirect).not.toHaveBeenCalled();
  });

  it("passes request errors to next", async () => {
    const error = new Error("body missing");
    const req = {
      get body() {
        throw error;
      },
      session: createSession(),
    };
    const res = createRes();
    const next = jest.fn();

    await login({})(req, res, next);

    expect(next).toHaveBeenCalledWith(error);
  });
});
