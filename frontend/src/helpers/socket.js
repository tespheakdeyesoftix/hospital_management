

import io from 'socket.io-client';
 

let host = window.location.hostname;
let protocol = window.location.protocol;
let port ="";

if (protocol=="http:"){
    port = ":" +  3001;
} 
 
 
 
let socket = io(protocol + "//" + host + port, { path: '/socketserver/socket.io' });

export default socket;


