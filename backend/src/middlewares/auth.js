const { validateToken } = require("../utils/auth");

function checkForAuthenticationCookie(cookieName) {
  return (req, res, next) => {
    const tokenCookieValue = req.cookies[cookieName];

    const authHeader = req.headers["authorization"];
    const token = tokenCookieValue || (authHeader && authHeader.split(" ")[1]);

    if (!token) {
      return next();
    }

    try {
      const userPayload = validateToken(token);
      req.user = userPayload;
    } catch (error) {
      res.clearCookie(cookieName);
    }

    return next();
  };
}

module.exports = {
  checkForAuthenticationCookie,
};