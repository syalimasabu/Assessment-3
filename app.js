const express=require('express');
const app=express();
const ejs=require('ejs');
const port=3000;
app.use(express.static('assets'));
app.use(express.urlencoded({extended : true }));
app.use(express.json());
app.set('view engine','ejs')
const employeroutes=require('./routes/employeroutes')
app.use('/', employeroutes)





app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`);
});
