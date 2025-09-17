import config from "./config";
import express from "express";
import os from "node:os";

const server = express();

server.use(express.static("dist"));

server.use("/", (req, res) => {
    res.render("index", { content: "MNR" });
});

server.set("view engine", "ejs");

server.listen(config.PORT, config.HOST, () => {
    console.info(`Express server is listening at ${config.SERVER_URL}`);
    `free memory: ${os.freemem() / 1024 / 1024}`;
});