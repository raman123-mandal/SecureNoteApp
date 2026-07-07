const jwt=require('jsonwebtoken');

const admin = (req,res,next) => {
  try {
    if(req.user.role !== 'admin'){
      return res.status(403).json({ message: 'Access denied. Admins only.' });
    }
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Invalid token.' });
  }
}

module.exports = admin;