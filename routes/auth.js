const express = require('express');
const router = express.Router();
const {registerHandler, loginHandler, logoutHandler, createNoteHandler, readNotesHandler, updateNoteHandler, deleteNoteHandler, handleAdminUsers, handleDeleteUser, handleAdminUserNotes} = require('../controlers/authController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// Register route
router.get('/register', (req, res) => res.render('register'));
router.post('/register', registerHandler);

// Login route
router.get('/login', (req, res) => res.render('loginPage'));
router.post('/login', loginHandler);

// Logout route
router.post('/logout', logoutHandler);

// Dashboard route

router.get('/dashboard', auth, (req, res) => {
  res.render('dashboard', { user: req.user });
});

// note routes
router.get('/notes', auth, (req, res) => {
  res.render('notes', { user: req.user });
});
router.post('/notes', auth, createNoteHandler);

//Read Own Notes
router.get('/showNotes', auth, readNotesHandler);

//Update Own Notes
router.get('/notes/edit/:id', auth, updateNoteHandler);
router.post('/notes/edit/:id', auth, updateNoteHandler);

//Delete Own Notes
router.post('/notes/delete/:id', auth, deleteNoteHandler);


// Admin routes
router.get('/admin/view-users', auth,admin,handleAdminUsers);

// Admin delete user route
router.post('/admin/delete-user/:id', auth, admin,handleDeleteUser);
// Admin view user notes route
router.get('/admin/user-notes/:id', auth, admin, handleAdminUserNotes);

module.exports = router;