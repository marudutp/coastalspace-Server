import { Room, Client } from "colyseus";

type PlayerState = {
    x: number;
    y: number;
    z: number;
};

export class WorldRoom extends Room {
    players = new Map<string, PlayerState>();
    lastOffer: any = null;

    onCreate() {
        //untuk test manual VOICE
        // this.onMessage("offer", (c, o) => this.broadcast("offer", o, { except: c }));
        // this.onMessage("answer", (c, a) => this.broadcast("answer", a, { except: c }));
        // this.onMessage("ice", (c, i) => this.broadcast("ice", i, { except: c }));

        this.onMessage("move", (client, state) => {
            this.broadcast("state", [client.sessionId, state]);
        });

        // this.onMessage("voice-offer", (client, offer) => {
        //     console.log("SERVER RECEIVED OFFER");
        //     this.broadcast("voice-offer", offer, { except: client });
        // });
        this.onMessage("voice-offer", (client, offer) => {
            console.log("SERVER RECEIVED OFFER");
            this.lastOffer = offer;
            this.broadcast("voice-offer", offer, { except: client });
        });

        this.onMessage("voice-answer", (client, answer) => {
            console.log("SERVER RECEIVED ANSWER");
            this.broadcast("voice-answer", answer, { except: client });
        });

        this.onMessage("voice-ice", (client, candidate) => {
            console.log("SERVER RECEIVED ICE");
            this.broadcast("voice-ice", candidate, { except: client });
        });

    }


    // onJoin(client: Client) {
    //     this.players.set(client.sessionId, { x: 0, y: 1, z: 0 });

    //     const isInitiator = this.clients.length === 1;
    //     client.send("voice-role", isInitiator);
    // }

    // onJoin(client: Client) {
    //     console.log(client.sessionId, "joined");

    //     // Tentukan initiator = client pertama di room
    //     const isInitiator = this.clients[0] === client;

    //     client.send("voice-role", isInitiator);
    // }
    onJoin(client: Client) {
        console.log(client.sessionId, "joined");

        const isInitiator = this.clients[0] === client;
        client.send("voice-role", isInitiator);

        // 🔥 kirim OFFER lama ke client yang baru join
        if (!isInitiator && this.lastOffer) {
            console.log("SERVER SENDS STORED OFFER TO NEW CLIENT");
            client.send("voice-offer", this.lastOffer);
        }
    }


    onLeave(client: Client) {
        this.players.delete(client.sessionId);
    }
}
