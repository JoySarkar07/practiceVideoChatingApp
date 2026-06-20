import { Component, ElementRef, inject, signal, ViewChild } from '@angular/core';
import { Socket } from '../../services/socket';
import { PeerService } from '../../services/peer-service';

@Component({
  selector: 'app-lobby-page',
  imports: [],
  templateUrl: './lobby-page.html',
  styleUrl: './lobby-page.css',
})
export class LobbyPage {
  socket = inject(Socket);
  peer = inject(PeerService);

  myStream = signal<any>(null);

  @ViewChild('localVideo')
  localVideo !: ElementRef<HTMLVideoElement>

  handleNewUserJoined = async (data:any)=>{
    const { email } = data;
    console.log("New user joined with email : ", email);
    const offer = await this.peer.createOffer();
    this.socket.io.emit('call-user', {email, offer});
  }

  handleIncomminCall = async (data:any)=>{
    const { from, offer } = data;
    console.log("Incomming call from : ", from, offer);
    const ans = await this.peer.createAnswer(offer);
    this.socket.io.emit('call-accepted', {email:from, ans})
  }

  handleCallAccepted = async (data:any)=>{
    const {ans} = data;
    console.log("call accepted");
    await this.peer.serRemoteAns(ans);
  }

  getUserMediaStream = async ()=>{
    const stream = await navigator.mediaDevices.getUserMedia({audio:true, video:true});
    this.myStream.set(stream);
    this.localVideo.nativeElement.srcObject = stream;
  }

  ngOnInit(){
    this.socket.io.on('user-joined', this.handleNewUserJoined);
    this.socket.io.on('incomming-call', this.handleIncomminCall);
    this.socket.io.on('call-accepted', this.handleCallAccepted);
    this.getUserMediaStream();
  }

}
