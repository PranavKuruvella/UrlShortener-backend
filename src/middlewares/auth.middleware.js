import { verifyToken } from '../utils/helper.js';  // your JWT verify helper
import { findUserById } from '../services/userService.js'; // your DB call
import { UnauthorizedError } from '../utils/errorHandler.js'; // your custom error class

export const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies?.accessToken;
    if (!token) {
      throw new UnauthorizedError('Unauthorized: No token provided');
    }

    const decoded = verifyToken(token);  // usually jwt.verify(token, secret)
    const user = await findUserById(decoded);

    if (!user) {
      throw new UnauthorizedError('Unauthorized: User not found');
    }

    req.user = user; // attach user to request for next middleware/controllers and no checking for further req
    next(); // proceed to next middleware or route handler

  } catch (error) {
    next(error); // pass the error to your centralized error handler middleware
  }
};
