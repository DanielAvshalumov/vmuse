import express from "express";
import session from "express-session"

const app = express();
const port = 3000;
app.use(session({
    'secret': '343ji43j4n3jn4jk3n',
    resave: false,
    saveUninitialized: true
}))

app.get('/set-session', (req, res) => {
    req.session.username = 'exampleUser';
    console.log(req.session.id);
    res.send('Session data set.');
  });
  
  app.get('/get-session', (req, res) => {
    const username = req.session.username || 'No session data';
    console.log(req.session.id);
    res.send(`Session username: ${username}`);
  });

app.listen(port, () => {
    console.log(`Serever listening on port ${port}`);
})