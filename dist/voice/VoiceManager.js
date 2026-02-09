export class VoiceManager {
    async init() {
        this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        console.log("Mic ready");
        return this.stream;
    }
}
