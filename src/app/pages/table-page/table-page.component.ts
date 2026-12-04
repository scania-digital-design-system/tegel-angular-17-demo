import { Component, inject } from "@angular/core";
import { BasicTableComponent } from "./basic-table.component";
import { BatchActionsTableComponent } from "./batch-actions-table.component";
import { SortableTableComponent } from "./sortable-table.component";
import { FilterTableComponent } from "./filter-table.component";
import { FilterColumnsTableComponent } from "./filter-columns-table.component";
import { PaginationTableComponent } from "./pagination-table.component";
import { ExpandableTableComponent } from "./expandable-table.component";
import { ZebraTableComponent } from "./zebra-table.component";
import { TableService } from "./table.service";
import { AsyncPipe } from "@angular/common";
import { TegelModule } from "@scania/tegel-angular-17";

@Component({
    selector: "app-table-page",
    template: `
    <app-basic-table></app-basic-table>
    <app-batch-actions-table></app-batch-actions-table>
    <app-sortable-table></app-sortable-table>
    <app-filter-table></app-filter-table>
    <app-filter-columns-table></app-filter-columns-table>
    <app-pagination-table></app-pagination-table>
    <app-expandable-table></app-expandable-table>
    <app-zebra-table></app-zebra-table>
  `,
    styles: [``],
    imports: [
        BasicTableComponent,
        BatchActionsTableComponent,
        SortableTableComponent,
        FilterTableComponent,
        FilterColumnsTableComponent,
        PaginationTableComponent,
        ExpandableTableComponent,
        ZebraTableComponent,
        TegelModule,
    ],
    providers: [TableService]
})
export default class TablePageComponent {
  tableService = inject(TableService);
}
