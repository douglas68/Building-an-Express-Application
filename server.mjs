import express from 'express';
import logReq from './middleware/middleFunctions.mjs';
import errHandling from './middleware/errorHandling.mjs';
import router from './Routes/routing.mjs';
import fs from "fs";

const app = express();
const PORT = 3000;

app.use(express.static("./styles"));

//  Build Template engine definition
app.engine("perscholas", (filePath, options, callback) => {
  fs.readFile(filePath, (err, content) => {
    if (err) return callback(err);

    let rendered;

    if (options.img) {
      rendered = content
        .toString()
        .replaceAll("#title#", options.title)
        .replace("#content#", options.content)
        .replace("#img#", options.img);
    } else {
      rendered = content
        .toString()
        .replaceAll("#title#", options.title)
        .replace("#content#", options.content);
    }

    return callback(null, rendered);
  });
});

app.set("views", "./views"); // Specify directory for templates
app.set("view engine", "LTO"); // Register template engine

// Middleware
app.use(logReq);

// Routes
app.use("/", router);
app.get("/home", (req, res) => {
  let option = {
    title: "",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    img: "",
  };

  res.render("home", option);
});

app.get("/interestForm", (req, res) => {
  let option = {
    title: "Interest Form",
    content: "Your Username:",
  };
  res.render("form", option);
});

app.post("/something", (req, res) => {
  res.send("success");
});

// Global Error Hanlding Middleware
app.use(errHandling);

// Server Listener
app.listen(PORT, () => {
  console.log(`Server Running on Port: ${PORT}`);
});