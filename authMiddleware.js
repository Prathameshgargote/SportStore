const jwt = require("jsonwebtoken");
const APP_SECRET = "myappsecret";
const USERNAME = "admin";
const PASSWORD = "secret";

const mappings = {
  get: ["/api/orders", "/orders"],
  post: ["/api/products", "/products", "/api/categories", "/categories"]
};

function requiresAuth(method, url) {
  return (mappings[method.toLowerCase()] || [])
    .find(p => url.startsWith(p)) !== undefined;
}

module.exports = function (req, res, next) {
  if (req.url.endsWith("/login") && req.method == "POST") {
    if (req.body && req.body.name === USERNAME && req.body.password === PASSWORD) {
      // ✅ Correct way: put expiresIn in options
      let token = jwt.sign({ data: USERNAME }, APP_SECRET, { expiresIn: "1h" });
      res.json({ success: true, token: token });
    } else {
      res.json({ success: false });
    }
    return; // no need res.end() after res.json()
  } else if (requiresAuth(req.method, req.url)) {
    let token = req.headers["authorization"] || "";
    
    if (token.startsWith("Bearer ")) {   // ✅ use space, not < >
      token = token.substring(7);
      try {
        jwt.verify(token, APP_SECRET);
        next();
        return;
      } catch (err) {
        res.status(401).json({ error: "Invalid token" });
        return;
      }
    }
    res.status(401).json({ error: "No token provided" });
    return;
  }
  next();
};
