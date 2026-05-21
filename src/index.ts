import { server } from './server/Server';

server.listen(process.env.PORT || 8000 , () => {
    console.log("Rodando");
});