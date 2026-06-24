import jwt from 'jsonwebtoken';
import userRepository from '../../features/user/user.repository.js';

const JWT_SECRET = 'mysuperpupersecretjwtsecret';

const authGuard = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({
      message: 'Missing authorization header'
    });
  }
  const [type, token] = authHeader.split(' ');
  if (type !== 'Bearer' || !token) {
    return res.status(401).json({
      message: 'Invalid authorization format'
    });
  }
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = await userRepository.getById(payload.id);
    next();
  } catch {
    return res.status(401).json({
      message: 'Invalid token'
    });
  }
};

export default authGuard;