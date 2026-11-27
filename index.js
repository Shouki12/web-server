import express from 'express'
import path from "node:path";

const app = express()

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(import.meta.dirname, "public")));

// app.get('/', (req, res) => {
//   res.send('<h1>Toppage</h1>')
// })

app.post('/api/v1/quiz', (req, res) => {
  const answer = req.body.answer;
  if (answer === "2") {
    // res.send(<h1>correct</h1>)
    res.redirect("/correct.html");
  }
  // res.send(<h1>miss</h1>);
  res.redirect("/wrong.html");
});

app.get('/about', (req, res) => {
  res.send('Aboutpage')
})

app.listen(3000, () => {
  console.log("I am running")
})

console.log("last")

