import express from 'express';
import pg from 'pg';
import bodyParser from  'body-parser';
import axios from 'axios';
const app = express();
const port = 3000;
// MiddleWares
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
// Connecting DB
const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "bookNotes",
  password: "17172626@$",
  port: 5432,
});
db.connect();
let rows;
// Home route
app.get("/",async (req,res)=>{
  try {
    let result=await db.query("select * from books where books.id<10");
    rows=result.rows;
  res.render("index.ejs",{books:result.rows})
  } catch (error) {
     console.error("Error fetching from Open Library:", error.message);
    res.status(500).json({ error: "Failed to fetch data" });
  }
})
// Get Edit Route
app.get("/edit",(req,res)=>{
  try {
     console.log(req.query.id);
  const findId=rows.find((item)=>item.id==req.query.id);
  res.render("editForm.ejs",{findId});
  } catch (error) {
    console.error("Error fetching from Open Library:", error.message);
    res.status(500).json({ error: "Failed to fetch data" });
  }
 
})
//  Post Route For Edit
app.post("/edit",async(req,res)=>{
 try {
   console.log(req.body);
  const result=await db.query(`UPDATE books set booknotes='${req.body.notes}',bookrating='${req.body.rating}' where id=${req.body.id}`)
  res.redirect("/")
 } catch (error) {
  console.error("Error fetching from Open Library:", error.message);
    res.status(500).json({ error: "Failed to fetch data" });
 }
})
app.get("/add",(req,res)=>{
  res.render("addBook.ejs")
})
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});






// app.get("/import", async (req, res) => {
//   try {
//     const result = await axios.get("https://openlibrary.org/people/mekBot/books/want-to-read.json");
//     // https://covers.openlibrary.org/b/olid/O242412M-L.jpg  for covers 
//     // https://openlibrary.org/works/OL16568840W.json   for description
//     let data=result.data.reading_log_entries;
//     let books=[];
//     for(let i=0;i<data.length;i++){
//       console.log(data[i].work);
//       let insertData=await db.query("INSERT INTO books (booktitle,bookdescription,booknotes,bookcoversrc,bookrating,user_id) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *",[data[i].work.title,`https://openlibrary.org/${data[i].work.key}.json`,'',`https://covers.openlibrary.org/b/id/${data[i].work.cover_id}-L.jpg`,4,1]);
//        console.log(insertData);
//     }
   
    
//     res.render("index.ejs",{books})
//   } catch (error) {
//     console.error("Error fetching from Open Library:", error.message);
//     res.status(500).json({ error: "Failed to fetch data" });
//   }
// });