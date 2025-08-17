import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { SourceDataService } from 'src/app/service/source-data.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {

  LogInform!: FormGroup

  constructor(
    private _sourcedata: SourceDataService,
    private _router:Router
  ) { }

  ngOnInit(): void {
    this.createform()
  }

  createform() {
    this.LogInform = new FormGroup({
      USERNAME: new FormControl(''),
      PASSWORD: new FormControl('')

    })
  }
  // onlogIn() {
  //   let loginObj = this.LogInform.value
  //   this._sourcedata.authenticate(loginObj).subscribe({
  //     next: res => {
  //       if (res.success) {
  //         console.log(res);

  //         // this.message = "✅ Login successful!";
  //       } else {
  //         console.log(res);

  //         // this.message = "❌ Invalid credentials";
  //       }
  //     },
  //     error: (err) => {
  //       console.log(err);

  //     }
  //   });
  // }

  onlogIn() {
  const loginObj = {
    name: this.LogInform.value.USERNAME,
    password: this.LogInform.value.PASSWORD
  };
  this._sourcedata.authenticate(loginObj).subscribe({
    next: res => {
      if (res.success) {
        this._router.navigate(['admin'])
        this.LogInform.reset()
        console.log("✅ Login success:", res);
      } else {
        console.log("❌ Invalid credentials:", res);
      }
    },
    error: (err) => {
      console.log("❌ Error:", err);
    }
  });
}


}
