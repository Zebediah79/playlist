import express from "express";

import playlist from "#db/playlist";

const app = express();

// our API is defined here
// this handles requests to http://localhost:3000/
// req is an object that represents an incoming request
// res is an object that represents the outgoing response
app.route("/").get((req, res) => {
  res.send("You've reached the playlist API");
});
//
// this is more typical of how these routes are written(syntax not features) in production.

app.get("/", (req, res) => {
  res.send(
    "you've reached the playlist api, this time from a different endpoint"
  );
});

app.route("/playlist").get((req, res) => {
  res.send(playlist);
});

app.route("/playlist/:index").get((req, res) => {
  const { index } = req.params;
  const song = playlist[index];
  if (!song) return res.status(404).send("That song is not in the playlist.");
  res.send(song);
});
export default app;
