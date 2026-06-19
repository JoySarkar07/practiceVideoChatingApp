import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { io } from 'socket.io-client';

@Component({
  selector: 'app-home-page',
  imports: [ReactiveFormsModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {

  formBuilder = inject(FormBuilder);

  io = io('http://localhost:3000')

  formData = this.formBuilder.group({
    email: "",
    roomId: ""
  });

  ngOnInit(){
    
  }

  openRoom(){
    console.log(this.formData.value);
    this.io.emit('join-room', this.formData.value);
  }
}
