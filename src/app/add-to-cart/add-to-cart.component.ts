import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Subscription } from 'rxjs';
import { UsersService } from '../users.service';

@Component({
  selector: 'app-add-to-cart',
  templateUrl: './add-to-cart.component.html',
  styleUrls: ['./add-to-cart.component.css']
})
export class AddToCartComponent implements OnInit {
@Input() child:string=''
@Input() child2:string=''
private subscribe:Subscription[]=[]
parenttochild:string[]=[]

private sub:Subscription[]=[]
  behavioursubmsg: any;
  private replaysub:Subscription[]=[]
replaymessage:string[]=[]
private asynsub:Subscription[]=[]
asyncmessage=''
  constructor(private service:UsersService) { }

  ngOnInit(): void {
    this.subscribe.push(
      this.service.subject$.subscribe(v=>this.parenttochild.push(v))
    )
    this.sub.push(
      this.service.bsubject$.subscribe(b=>this.behavioursubmsg =b)
    )
    this.replaysub.push(
      this.service.replaysubject$.subscribe(r=>this.replaymessage.push(r)))
      
      this.asynsub.push(
        this.service.asyncsubject$.subscribe(a=>this.asyncmessage = a)
      )
              console.log(this.asyncmessage)

  }
   inputValue: string = '';

  // 🔹 Output event to send data to parent
  @Output() sendToParent = new EventEmitter<string>();

  submit() {
    // Emit the input value to parent
    this.sendToParent.emit(this.inputValue);
    this.inputValue=''
  }
  ngOnDestroy():void{
   this.asynsub.forEach(s => s.unsubscribe());
  }

}
