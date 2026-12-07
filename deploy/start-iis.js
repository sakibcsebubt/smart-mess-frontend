// IIS chooses the port. Only this machine can reach it.
process.env.PORT = process.env.ASPNETCORE_PORT;
process.env.HOSTNAME = "127.0.0.1";
require("./server.js");
