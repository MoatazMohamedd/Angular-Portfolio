import { Component, Inject } from "@angular/core";
import { Router } from "@angular/router";
import { TitleComponent } from "../title/title.component";
import { DOCUMENT } from "@angular/common";

@Component({
  selector: "app-portfolio",
  standalone: true,
  imports: [TitleComponent],
  templateUrl: "./portfolio.component.html",
  styleUrl: "./portfolio.component.css",
})
export class PortfolioComponent {
  constructor(@Inject(DOCUMENT) private document: Document) {}
  goToProject(index: number): void {
    if (index === 0)
      document.location.href =
        "https://play.google.com/store/apps/details?id=com.mcreations.gameorb";
    else document.location.href = "https://github.com/MoatazMohamedd/OTC-APP";
  }
}
