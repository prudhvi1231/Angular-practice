import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FormControl } from '@angular/forms';
import { AsyncSubject, BehaviorSubject, debounceTime, map, Observable, ReplaySubject, Subject, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
 searchInput = new FormControl('');  // ✅ declare here
  results: any[] = [];
  private subject = new Subject<string>();
  public subject$= this.subject.asObservable();


  private behsubject=new BehaviorSubject<string>("inital value");
  public bsubject$=this.behsubject.asObservable();

  private replaysubject=new ReplaySubject<string>(2);
  public replaysubject$=this.replaysubject.asObservable();

  private asyncsubject =new AsyncSubject<string>();
  public asyncsubject$= this.asyncsubject.asObservable();
  constructor(private http:HttpClient) { }
  ngOnInit(){
 
}
 searchUsers(query: string): Observable<any[]> {
    return this.http.get<any[]>(`https://fakestoreapi.com/products=${query}`);
  }

  getUserNames() {
    return this.http.get<any[]>('https://fakestoreapi.com/products')
      .pipe(
        map(users => users.map(u => u.title))  // only extract names
      );
  }
 getusers(){
  return this.http.get<any[]>('https://fakestoreapi.com/products').pipe(map(users=>users.map(r=>r.title)))
 }

 getdetails(){
  return this.http.get<any[] >('https://fakestoreapi.com/products').pipe(map(use=>use.filter(u=>u.category)))
}
  emitvalue(value:string){
    this.subject.next(value);
  }
  emitbvalue(value:string){
    this.behsubject.next(value)
  }
  emitreplayvalue(value:string){
  this.replaysubject.next(value)
  }
  emitasynvalue(value:string){
    this.asyncsubject.next(value)
  }
  emitasynccomplete(){
    this.asyncsubject.complete()
  }
}
