import { Component } from "@angular/core";
import { FooterMiniComponent } from "../footer-mini/footer-mini.component";

@Component({
  selector: "app-footer",
  standalone: true,
  imports: [FooterMiniComponent],
  templateUrl: "./footer.component.html",
  styleUrl: "./footer.component.css",
})
export class FooterComponent {}
