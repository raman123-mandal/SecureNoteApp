
const User = require('../model/User');
const Note = require('../model/Note');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

async function registerHandler(req,res){
  const user=req.body;
  try {
    if(!user.userName || !user.email || !user.password ){
    return res.json({message:"all filled is requiered"})
  }
  const existing=await User.findOne({ email: user.email });
  if(existing){
    return res.json({message:"user allready exist"});
  }
  const hashpassword=await bcrypt.hash(user.password,10);
      await User.create({
      userName: user.userName,
      email: user.email,
      password: hashpassword
  });
 return res.redirect("/login")
  } catch (error) {
    console.error('Register error:', error.message);
    res.status(500).json({ message: error.message });
  }
}

async function loginHandler(req,res){
  const { email, password } = req.body; 
  try{
    if(!email || !password){
      return res.status(400).json({ message: 'Please provide all required fields' });
    }
    const user = await User.findOne({ email });
    if(!user){
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
      return res.status(400).json({ message: 'Invalid credentials' });
    } 
    const token = jwt.sign({ id: user._id, email:user.email,userName:user.userName, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.cookie('token', token, {
       httpOnly: true,
       secure: process.env.NODE_ENV === 'production',
       sameSite: "strict",
       maxAge: 60 * 60 * 1000
    });
    res.redirect('/dashboard');
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' }); 
  }

}

async function logoutHandler(req,res){
  res.clearCookie('token');
  res.redirect('/login');
}

//notes create 

async function createNoteHandler(req, res) {
  const { title, content } = req.body;
  try {
    if (!title || !content) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }
    await Note.create({ title, content, author: req.user.id });
    res.redirect('/notes');
  } catch (error) {
    console.error('Note error:', error.message);
    res.status(500).json({ message: error.message });
  }
}

// Read Own Notes
async function readNotesHandler(req, res) { 
  try {
    const notes = await Note.find({ author: req.user.id });
    res.render('showNotes', { user: req.user, notes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Update Own Notes

async function updateNoteHandler(req, res) {
  const { id } = req.params;
  try {
    const note = await Note.findOne({ _id: id, author: req.user.id });
    if (!note) return res.status(404).json({ message: 'Note not found' });

    if (req.method === 'GET') {
      return res.render('editNote', { user: req.user, note });
    }

    const { title, content } = req.body;
    if (!title || !content) return res.status(400).json({ message: 'All fields are required' });
    note.title = title;
    note.content = content;
    await note.save();
    res.redirect('/showNotes');
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}


// Delete Own Notes
async function deleteNoteHandler(req, res) {
  const { id } = req.params;
  try {
    const note = await Note.findOneAndDelete({ _id: id, author: req.user.id });
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.redirect('/showNotes');
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
// Admin route handler
async function handleAdminUsers(req, res) {
  try {
    const users = await User.find();
    res.render('adminUsers', { user: req.user, users });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
} 

//Admin delete user handle
async function handleDeleteUser(req, res) {
  const { id } = req.params;  
  try {
    const user = await User.findByIdAndDelete(id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.redirect('/admin/view-users');
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Admin view user notes
async function handleAdminUserNotes(req, res) {
  try {
    const notes = await Note.find({ author: req.params.id });
    const targetUser = await User.findById(req.params.id);
    res.render('adminUserNotes', { user: req.user, notes, targetUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { registerHandler, loginHandler, logoutHandler, createNoteHandler, readNotesHandler, updateNoteHandler, deleteNoteHandler, handleAdminUsers, handleDeleteUser, handleAdminUserNotes };
