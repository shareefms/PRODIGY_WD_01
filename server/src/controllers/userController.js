export function profile(req, res) {
  res.json({
    message: 'Protected profile data loaded.',
    user: req.user.toSafeObject()
  });
}

export function adminOnly(req, res) {
  res.json({
    message: 'Admin-only data loaded.',
    user: req.user.toSafeObject()
  });
}
