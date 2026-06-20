import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PeerService {

  peer = new RTCPeerConnection({
    iceServers:[
      {
        urls:[
          "stun:stun4.l.google.com:19302"
        ]
      }
    ]
  });


  async createOffer(){
    const offer = await this.peer.createOffer();
    await this.peer.setLocalDescription(offer);
    return offer;
  }

  async createAnswer(offer:any){
    await this.peer.setRemoteDescription(offer);
    const answer = await this.peer.createAnswer();
    await this.peer.setLocalDescription(answer);
    return answer;
  }

  async serRemoteAns(ans:any){
    await this.peer.setRemoteDescription(ans);
  }

}
