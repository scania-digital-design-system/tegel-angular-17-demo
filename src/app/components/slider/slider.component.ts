
import { Component } from "@angular/core";
import { TegelModule } from "@scania/tegel-angular-17";

@Component({
    selector: "app-slider",
    templateUrl: "./slider.component.html",
    styleUrls: ["./slider.component.css"],
    imports: [TegelModule]
})
export default class SliderComponent {
  value: string = "10";
  leftValue: string = '55';
  rightValue: string = '78';
  constructor() {}

  onTdsInput(event: any): void {
    console.log(event.target);
    this.value = event.target.value;
  }
  onTdsInputRange(event: any): void {
    this.leftValue = event.target.leftValue;
    this.rightValue = event.target.rightValue;
  }

}
