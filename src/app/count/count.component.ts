import {Component, OnInit, signal} from '@angular/core';
import {IonButton, IonInput, IonItem, IonList} from "@ionic/angular/standalone";

@Component({
  selector: 'app-count',
  templateUrl: './count.component.html',
  styleUrls: ['./count.component.scss'],
  imports: [IonButton, IonInput, IonList, IonItem,]
})
export class CountComponent implements OnInit {
  counter = signal(0);


  constructor() {
  }

  ngOnInit(): void {
    throw new Error("Method not implemented.");
  }

  increment() {
    //this.counter.set(1);
    // this.counter.update((value )=> {
    //   if (value < 10) {
    //     return value + 1
    //   }
    //   return 10;
    // } );
    this.counter.update(value => value + 1);
  }

  decrement() {
    this.counter.update((value) => {
      if (value > 0) {
        return value - 1;
      }
      return value;
    });
  }

}
