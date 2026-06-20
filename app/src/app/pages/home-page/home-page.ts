import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Socket } from '../../services/socket';

@Component({
  selector: 'app-home-page',
  imports: [ReactiveFormsModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {

  formBuilder = inject(FormBuilder);
  router = inject(Router);
  socket = inject(Socket);

  formData = this.formBuilder.group({
    email: "",
    roomId: ""
  });

  ngOnInit(){
    this.socket.io.on('joined-room', (data)=>{
      const { roomId } = data; 
      console.log("roomId : ", roomId);
      this.router.navigate(["/lobby", roomId])
      // this.router.navigateByUrl("/lobby");
    })
  }

  openRoom(){
    console.log(this.formData.value);
    this.socket.io.emit('join-room', this.formData.value);
  }
}
