// IIS chooses the port. Only this machine can reach it.
process.env.PORT = process.env.ASPNETCORE_PORT;
process.env.HOSTNAME = "127.0.0.1";
// eslint-disable-next-line @typescript-eslint/no-require-imports -- server.js of the Next.js build must load after the lines above.
require("./server.js");
