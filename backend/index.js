const {Client} =require('pg')
const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());
const port = 3001;

//database connection 
const con=new Client ({
    user:'postgres',
    host:'localhost',
    database:'DBnote',
    password:'12345678',
    port:5432,

})
//connect to database
con.connect().then(()=>{
    console.log("Connected");
}

)
//API to insert note into database
app.post('/addnote',async(req,res)=>{
    const {name,id,address}=req.body;
    //insert note into database using insert query
    const InsertQuery=`INSERT INTO note (name,id,address) VALUES ($1,$2,$3)`;

    con.query(InsertQuery,[name,id,address],
        (err,result)=>
        {
            if(err){
                console.log(err);
            }else{
                res.send("Values Inserted");
                console.log(result);
            }
        }

    )
})
//API to fetch note from database
app.get('/getnote',async(req,res)=>
{
    //fetch notes from database using select query
    const SelectQuery=`SELECT *FROM note`;
    con.query(SelectQuery,(err,result)=>
    {
        if(err){
            res.log(err);

        }
        else{
            res.send(result.rows);
            console.log(result.rows);
        }

    })
});

//start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});


