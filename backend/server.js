import {createServer} from "http";
import {Server} from "socket.io";
import { translateText } from "./translationService.js";
import { text } from "stream/consumers";

const httpServeer = createServer();
const io = new Server(httpServeer, {cors : {origin: '*'}});

io.on ('connection',(socket) => {
    console.log ("Client Connected:", socket.id);


socket.on("translate", async ({text, language}) => {
    console.log (`Translating: "${text}" to ${language}`);
    const translated = await translateText(text, language);
    console.log(`Result": "${translated}"`);
    socket.emit(`translation`, {original: text, translated});
});
});
httpServeer.listen(3002, () => {
    console.log("Server is runiing on port 3002");
})