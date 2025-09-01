import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { debounceTime, observable, switchMap } from 'rxjs';
import { UsersService } from '../users.service';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
userform:FormGroup=new FormGroup({})
submitted:boolean=false
parenttochild:string='welcome  child'
parenttochild2:string=''
reciveddaata:string=''

obs=new Observable((nums)=>{
nums.next(100)
nums.next(101)
nums.next(120)
nums.error("error occured")
nums.complete()

})
arr:any=[]
   searchInput = new FormControl('');   // input binding
  results: any[] = []; 
  inputvalue:string='' 
  inputbehvalue:string=''
  replayinput:any
  asyncinput: string='';
  stored: string[]=[];
  filtered: any;
  store:any[]=["02-09-2025"]
  amount: number = 0;
  searchText:string=''
  constructor(private fb:FormBuilder,private http:HttpClient,private userService:UsersService,private router:Router) { }

  ngOnInit(): void {
   this.userService.getUserNames().subscribe((res)=>{
    this.stored=res
   console.log("userdetails",res)
   })

   this.userService.getdetails().subscribe((res)=>{
    this.filtered=res 
    console.log("filtered",this.filtered)
   })
    
 this.obs.subscribe({
     next: (data)=>this.arr.push(data),
     error: (err)=>console.log(err),
      complete:()=>{
        console.log(this.arr)
        for(let i in this.arr){
          this.arr[i]+=100
        }
                console.log(this.arr)

      }}

    )
   
   
  this.searchInput.valueChanges.pipe(
      debounceTime(300),
      switchMap(value => this.userService.searchUsers(value))   // ✅ call service method
    ).subscribe(data => {
      this.results = data;
      console.log(this.results)
    });
  

    this.userform=this.fb.group({
     'username':['',Validators.required],
     'password':['',Validators.required]
    })
  }
  submit(){
    console.log(this.userform.value)
    this.parenttochild=this.userform.value.username
    this.parenttochild2=this.userform.value.password
if(!this.userform){
  return 

}

  }

  parentToChild: string = 'Hello Child';
  receivedFromChild: string = '';

  // Function that gets called when child emits
  handleChildData(data: string) {
    this.receivedFromChild = data;
  }
  send(){
    this.userService.emitvalue(this.inputvalue)
  }

  sendbeh(){
    this.userService.emitbvalue(this.inputbehvalue)
  }
  replaysubject(){
    this.userService.emitreplayvalue(this.replayinput)
  }
  asyncsubject(){
    this.userService.emitasynvalue(this.asyncinput)
  }
  completeasync(){
    this.userService.emitasynccomplete()
  }

   names: string[] = ['Prudhvi', 'Teja', 'Angular', 'Developer', 'Frontend'];

  showResults: boolean = false;

  onSearch() {
    this.showResults = true;
  }
  back(){
    this.router.navigate(['/login'])
  }
}
