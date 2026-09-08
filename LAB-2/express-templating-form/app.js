const express = require('express');
const app = express(); 
const PORT = 3000;   
// Set EJS as the templating engine 
app.set('view engine', 'ejs'); 
app.set('views', './views');   
app.get('/', (req, res) => {   
    res.render('index', {     
        title: 'EJS Templating Demo',    
         name: 'Student',     
         date: new Date().toDateString(),   
          subjects: ['ExpressJS', 'ReactJS', 'MongoDB'],     
          isStudent: true   }); });  
app.listen(PORT, () => {  
 console.log(`Server running at http://localhost:${PORT}`);
}); 