const express = require('express'); 
const mongoose = require('mongoose'); 
const path = require('path'); 
const Student = require('./models/Student'); 
  
const app = express(); 
const PORT = 3000; 
  
app.use(express.json()); 
app.use(express.static(path.join(__dirname, 'public'))); 
  
mongoose.connect('mongodb://localhost:27017/studentDB') 
  .then(() => console.log('MongoDB connected')) 
  .catch(err => console.log('Connection error:', err)); 
  
// Same REST API as Part (a) 
app.get('/api/students', async (req, res) => { 
  const students = await Student.find(); 
  res.json(students); 
}); 
  
app.post('/api/students', async (req, res) => { 
  const student = new Student(req.body); 
  const saved = await student.save(); 
  res.status(201).json(saved); 
}); 
app.put('/api/students/:id', async (req, res) => { 
  const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true }); 
  res.json(updated); 
}); 
  
app.delete('/api/students/:id', async (req, res) => { 
  await Student.findByIdAndDelete(req.params.id); 
  res.json({ message: 'Deleted' }); 
}); 
  
app.listen(PORT, () => { 
  console.log(`Server running at http://localhost:${PORT}`); 
});