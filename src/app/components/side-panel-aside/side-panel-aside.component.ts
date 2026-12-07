import { AfterViewInit, Component, OnDestroy, ViewChild } from "@angular/core";
import { TegelModule } from "@scania/tegel-angular-17";

@Component({
  selector: "app-side-panel-aside",
  templateUrl: "./side-panel-aside.component.html",
  imports: [TegelModule],
})
export default class SidePanelAsideComponent implements AfterViewInit, OnDestroy {
  @ViewChild("asidePanel", { static: true }) asidePanel?: HTMLTdsSidePanelElement;

  private resizeObserver?: ResizeObserver;

  ngAfterViewInit(): void {
    const header = document.querySelector("tds-header");
    const banner = document.querySelector("tds-banner");
    const footer = document.querySelector("tds-footer");
    const updateTop = () => {
      const headerBottom = header?.getBoundingClientRect().bottom ?? 64;
      const footerTop = footer?.getBoundingClientRect().top ?? 101;
      if (this.asidePanel) {
        this.asidePanel.top = Math.round(headerBottom);
        this.asidePanel.bottom = Math.round(footerTop);
      }
    };

    updateTop();
    if (header && typeof ResizeObserver !== "undefined") {
      this.resizeObserver = new ResizeObserver(updateTop);
      this.resizeObserver.observe(header);
      if (banner)  this.resizeObserver.observe(banner);
    }
    window.addEventListener("resize", updateTop);
    this.removeResizeListener = () => window.removeEventListener("resize", updateTop);
  }

  private removeResizeListener?: () => void;

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
    this.removeResizeListener?.();
  }
}
