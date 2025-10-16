import app from "#app";
//common js version
//const app = requires("./app.js");

// specify port
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is alive on port ${PORT}`);
});
