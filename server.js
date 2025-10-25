require('dotenv').config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const session = require('express-session');
const MongoStore = require('connect-mongo');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/merryweather';

// Connect DB
mongoose.connect(MONGO_URI, {useNewUrlParser:true, useUnifiedTopology:true})
  .then(()=> console.log('MongoDB connected'))
  .catch(err => console.warn('MongoDB connect error:', err.message));

// Models
const Schema = mongoose.Schema;
const UserSchema = new Schema({
  name: String,
  email: String,
  role: {type:String, default:'employee'},
  disabledClock: {type:Boolean, default:false}
});
const AttendanceSchema = new Schema({
  userEmail: String,
  type: String, // in / out
  time: {type: Date, default: Date.now}
});
const NotificationSchema = new Schema({
  title: String,
  message: String,
  createdAt: {type: Date, default: Date.now}
});
const User = mongoose.model('User', UserSchema);
const Attendance = mongoose.model('Attendance', AttendanceSchema);
const Notification = mongoose.model('Notification', NotificationSchema);

// View engine + static
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use('/public', express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'mw-secret',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: MONGO_URI })
}));

// Middleware: load latest notification
app.use(async (req, res, next) => {
  res.locals.mainLogo = '/public/images/logo.png';
  res.locals.bgImage = '/public/images/unnamed.jpg';
  res.locals.notification = await Notification.findOne().sort({createdAt:-1}).lean();
  next();
});

// Simple admin auth middleware
function requireAdmin(req, res, next) {
  if (req.session && req.session.isAdmin) return next();
  res.redirect('/admin');
}

// Routes
app.get('/', async (req, res) => {
  res.render('index', {page:'home'});
});

app.get('/history', async (req, res) => {
  const history = await Attendance.find().sort({time:-1}).limit(200).lean();
  res.render('history', {history, page:'history'});
});

app.get('/employees', async (req, res) => {
  const users = await User.find().lean();
  res.render('employees', {users, page:'employees'});
});

app.get('/rules', async (req, res) => {
  res.render('rules', {page:'rules'});
});

app.get('/admin', async (req, res) => {
  if (req.method === 'GET') {
    res.render('admin', {page:'admin', error:null});
  }
});

app.post('/admin', async (req, res) => {
  const {email, password} = req.body;
  if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    res.redirect('/admin/dashboard');
  } else {
    res.render('admin', {page:'admin', error:'Sai thông tin đăng nhập'});
  }
});

app.get('/admin/dashboard', requireAdmin, async (req, res) => {
  const users = await User.find().lean();
  const history = await Attendance.find().sort({time:-1}).limit(100).lean();
  res.render('admin_dashboard', {users, history, page:'admin'});
});

app.post('/admin/notify', requireAdmin, async (req, res) => {
  const {title, message} = req.body;
  await Notification.create({title, message});
  res.redirect('/admin/dashboard');
});

app.post('/admin/toggleClock', requireAdmin, async (req, res) => {
  const {email, disabled} = req.body;
  await User.updateOne({email}, {$set: {disabledClock: disabled === 'true'}});
  res.redirect('/admin/dashboard');
});

app.get('/logout', (req, res) => {
  req.session.destroy(()=>res.redirect('/'));
});

// API: clock in/out
app.post('/api/clock', async (req, res) => {
  const {email, type} = req.body;
  const user = await User.findOne({email}).lean();
  if (!user) return res.status(404).json({error:'Người dùng không tồn tại'});
  if (user.disabledClock) return res.status(403).json({error:'Chấm công đã bị tắt bởi quản trị'});
  const rec = await Attendance.create({userEmail: email, type});
  res.json({ok:true, record: rec});
});

// Simple seed route to create demo users (development)
app.get('/seed', async (req, res) => {
  await User.create([{name:'Quý Nguyễn', email:'quyyeunga20@gmail.com', role:'admin'},{name:'Nhân viên A', email:'nv1@company.local'},{name:'Nhân viên B', email:'nv2@company.local'}]);
  res.send('Seeded');
});

app.listen(PORT, ()=>console.log('Server running on port', PORT));
