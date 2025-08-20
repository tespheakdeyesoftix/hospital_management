function socket_handlers(socket) {
    socket.on("hello", () => {
        console.log("hello world!");
    });
}

module.exports = socket_handlers;