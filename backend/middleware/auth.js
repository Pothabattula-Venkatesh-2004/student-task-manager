const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  try {
    // Look for token in the 'Authorization' header
    const token = req.header('Authorization').replace('Bearer ', '');
    
    if (!token) return res.status(401).json({ msg: "No token, authorization denied" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id; // Add the User ID to the request object
    next();
  } catch (err) {
    res.status(401).json({ msg: "Token is not valid" });
  }
};

module.exports = auth;