import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  constructor(private router:Router,private auth: AuthService,) { }

  ngOnInit(): void {
  }
 loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', Validators.required)
  });

  submit() {
    console.log(this.loginForm.value);
    this.router.navigate(['/products'])
  }

   username = '';
  password = '';
  errorMessage = '';



  login() {
    if (this.auth.login(this.username, this.password)) {
      this.router.navigate(['/products']);
    } else {
      this.errorMessage = 'Invalid username or password';
    }
  }
}
