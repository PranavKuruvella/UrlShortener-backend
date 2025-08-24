
export const cookieOptions = {
  httpOnly: true,          // Prevents client-side JS from accessing the cookie
  secure: process.env.NODE_ENV === 'production', // Sends cookie only over HTTPS in production
  sameSite: 'lax',
  maxAge: 24 * 60 * 60 * 1000, // Cookie expiration (e.g. 1 day in milliseconds)               
};
