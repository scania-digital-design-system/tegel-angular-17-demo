import { Component } from "@angular/core";
import { TegelModule } from "@scania/tegel-angular-17";

interface Delivery {
  id: number;
  truck: string;
  driver: string;
  country: string;
  status: string;
}

type FilterColumn = "truck" | "country" | "status";
type SortColumn = "truck" | "driver";

const deliveries: Delivery[] = [
  {
    id: 1,
    truck: "R-series",
    driver: "Alex Morgan",
    country: "Sweden",
    status: "In transit",
  },
  {
    id: 2,
    truck: "S-series",
    driver: "Samira Hassan",
    country: "Germany",
    status: "Delivered",
  },
  {
    id: 3,
    truck: "P-series",
    driver: "Erik Lind",
    country: "Norway",
    status: "Scheduled",
  },
  {
    id: 4,
    truck: "R-series",
    driver: "Marta Silva",
    country: "Germany",
    status: "Delivered",
  },
  {
    id: 5,
    truck: "P-series",
    driver: "Noah Berg",
    country: "Sweden",
    status: "In transit",
  },
  {
    id: 6,
    truck: "S-series",
    driver: "Lena Fischer",
    country: "Denmark",
    status: "Scheduled",
  },
  {
    id: 7,
    truck: "R-series",
    driver: "Oskar Nilsson",
    country: "Norway",
    status: "Delivered",
  },
  {
    id: 8,
    truck: "P-series",
    driver: "Freya Jensen",
    country: "Denmark",
    status: "In transit",
  },
  {
    id: 9,
    truck: "S-series",
    driver: "Daniel Weber",
    country: "Sweden",
    status: "Scheduled",
  },
];

function optionsFor(column: FilterColumn) {
  return [...new Set(deliveries.map((delivery) => delivery[column]))]
    .sort((a, b) => a.localeCompare(b))
    .map((value) => ({ value, label: value }));
}

@Component({
  selector: "app-filter-columns-table",
  imports: [TegelModule],
  template: `
    <div class="tds-headline-02 tds-u-pb1 tds-u-pt3">
      Filter Columns (Inline Menu)
    </div>
    <p>
      Filter deliveries by truck type, country, or status using the inline
      column menus. Sort by truck type or driver name.
    </p>
    <tds-table
      vertical-dividers="false"
      compact-design="false"
      responsive
      no-min-width
    >
      <tds-table-toolbar table-title="Deliveries"></tds-table-toolbar>
      <tds-table-header>
        <tds-header-cell
          cell-key="truck"
          cell-value="Truck type"
          filterable
          sortable
          [filterOptions]="truckOptions"
          [filterValues]="filters.truck"
          (tdsFilter)="handleFilter($event)"
          (tdsSort)="handleSort($event)"
        ></tds-header-cell>
        <tds-header-cell
          cell-key="driver"
          cell-value="Driver name"
          sortable
          (tdsSort)="handleSort($event)"
        ></tds-header-cell>
        <tds-header-cell
          cell-key="country"
          cell-value="Country"
          filterable
          [filterOptions]="countryOptions"
          [filterValues]="filters.country"
          (tdsFilter)="handleFilter($event)"
        ></tds-header-cell>
        <tds-header-cell
          cell-key="status"
          cell-value="Status"
          filterable
          [filterOptions]="statusOptions"
          [filterValues]="filters.status"
          (tdsFilter)="handleFilter($event)"
        ></tds-header-cell>
      </tds-table-header>
      <tds-table-body
        [emptyState]="tableData.length ? 'none' : 'no-filtered-data'"
      >
        <div slot="no-filtered-data">No matching deliveries</div>
        @for (row of tableData; track row.id) {
          <tds-table-body-row>
            <tds-body-cell cell-key="truck">{{ row.truck }}</tds-body-cell>
            <tds-body-cell cell-key="driver">{{ row.driver }}</tds-body-cell>
            <tds-body-cell cell-key="country">{{ row.country }}</tds-body-cell>
            <tds-body-cell cell-key="status">{{ row.status }}</tds-body-cell>
          </tds-table-body-row>
        }
      </tds-table-body>
    </tds-table>
  `,
})
export class FilterColumnsTableComponent {
  readonly truckOptions = optionsFor("truck");
  readonly countryOptions = optionsFor("country");
  readonly statusOptions = optionsFor("status");

  filters: Record<FilterColumn, string[]> = {
    truck: [],
    country: [],
    status: [],
  };
  tableData = [...deliveries];
  private sortColumn?: SortColumn;
  private sortDirection: "asc" | "desc" = "asc";

  handleFilter(
    event: CustomEvent<{
      columnKey: string | undefined;
      selectedValues: string[];
    }>,
  ) {
    const { columnKey, selectedValues } = event.detail;
    if (
      columnKey !== "truck" &&
      columnKey !== "country" &&
      columnKey !== "status"
    ) {
      throw new Error(`Unexpected filter column: ${columnKey}`);
    }

    this.filters = { ...this.filters, [columnKey]: [...selectedValues] };
    this.updateRows();
  }

  handleSort(
    event: CustomEvent<{
      columnKey: string | undefined;
      sortingDirection: "asc" | "desc";
    }>,
  ) {
    event.preventDefault();
    const { columnKey, sortingDirection } = event.detail;
    if (columnKey !== "truck" && columnKey !== "driver") {
      throw new Error(`Unexpected sort column: ${columnKey}`);
    }

    this.sortColumn = columnKey;
    this.sortDirection = sortingDirection;
    this.updateRows();
  }

  private updateRows() {
    this.tableData = deliveries.filter((delivery) =>
      (Object.keys(this.filters) as FilterColumn[]).every(
        (column) =>
          !this.filters[column].length ||
          this.filters[column].includes(delivery[column]),
      ),
    );

    if (this.sortColumn) {
      const column = this.sortColumn;
      const direction = this.sortDirection === "asc" ? 1 : -1;
      this.tableData.sort(
        (a, b) => a[column].localeCompare(b[column]) * direction,
      );
    }
  }
}
