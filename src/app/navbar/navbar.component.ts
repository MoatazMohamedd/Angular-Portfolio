import { NgClass } from "@angular/common";
import { Component, HostListener } from "@angular/core";
import { RouterLink, RouterLinkActive, RouterModule } from "@angular/router";

@Component({
  selector: "app-navbar",
  standalone: true,
  imports: [NgClass, RouterLink, RouterLinkActive],
  templateUrl: "./navbar.component.html",
  styleUrl: "./navbar.component.css",
})
export class NavbarComponent {
  isShrunk = false;

  @HostListener("window:scroll", [])
  onWindowScroll() {
    const offset = window.scrollY;
    this.isShrunk = offset > 12;
  }
}
