import express from "express";
import fetch from "node-fetch";
import moment from "moment";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

function getNowString() {
  return moment().format("MMMM Do YYYY, h:mm a");
}

// helper: get a quote from programming joke API
async function getProgrammingQuote() {
  try {
    const res = await fetch(
      "https://official-joke-api.appspot.com/jokes/programming/random"
    );

    if (!res.ok) {
      throw new Error(`Bad response: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    const joke = Array.isArray(data) ? data[0] : data;

    return {
      text: `${joke.setup} — ${joke.punchline}`,
      author: "Programming Joke API",
    };
  } catch (err) {
    console.error("Quote/Joke API error:", err.message);
    return {
      text: "Programming quote service is currently unavailable.",
      author: "",
    };
  }
}

// Routes

// Intro page – also shows Web API quote
app.get("/", async (req, res) => {
  const quote = await getProgrammingQuote();
  res.render("index", {
    page: "intro",
    now: getNowString(),
    quote,
  });
});

// Procedural
app.get("/procedural", (req, res) => {
  res.render("procedural", {
    page: "procedural",
    now: getNowString(),
  });
});

// OOP
app.get("/oop", (req, res) => {
  res.render("oop", {
    page: "oop",
    now: getNowString(),
  });
});

// Functional & Modern
app.get("/functional-modern", (req, res) => {
  res.render("functional-modern", {
    page: "functional",
    now: getNowString(),
  });
});

// About Page
app.get("/about", (req, res) => {
  res.render("about", {
    page: "about",
    now: getNowString(),
  });
});

app.listen(PORT, () => {
  console.log(`HW4 running at http://localhost:${PORT}`);
});
