import { Component, Input } from "@angular/core";

@Component({
  selector: "app-title",
  standalone: true,
  imports: [],
  templateUrl: "./title.component.html",
  styleUrl: "./title.component.css",
})
export class TitleComponent {
  @Input() color: string = "#000";
  @Input() title: string = "framework";
}
