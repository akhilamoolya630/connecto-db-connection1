exports.requireLogin = (req, res, next) => {
  if (!req.session.user) return res.redirect('/signin');
  next();
};
exports.requireStudent = (req, res, next) => {
  if (!req.session.user) return res.redirect('/signin');
  if (req.session.user.role !== 'student') return res.redirect('/company-dashboard');
  next();
};
exports.requireCompany = (req, res, next) => {
  if (!req.session.user) return res.redirect('/signin');
  if (req.session.user.role !== 'company') return res.redirect('/dashboard');
  next();
};
exports.redirectIfLoggedIn = (req, res, next) => {
  if (req.session.user) {
    return req.session.user.role === 'student'
      ? res.redirect('/dashboard')
      : res.redirect('/company-dashboard');
  }
  next();
};
