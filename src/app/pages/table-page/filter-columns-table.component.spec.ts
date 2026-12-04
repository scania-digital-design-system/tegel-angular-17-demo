import { FilterColumnsTableComponent } from "./filter-columns-table.component";

describe("FilterColumnsTableComponent", () => {
  it("combines inline filters and restores rows when selections are cleared", () => {
    const table = new FilterColumnsTableComponent();
    const filter = (columnKey: string, selectedValues: string[]) =>
      table.handleFilter(
        new CustomEvent("tdsFilter", { detail: { columnKey, selectedValues } }),
      );

    filter("truck", ["R-series"]);
    filter("country", ["Sweden"]);
    expect(table.tableData.map((row) => row.driver)).toEqual(["Alex Morgan"]);

    filter("status", ["Delivered"]);
    expect(table.tableData).toEqual([]);

    filter("country", []);
    expect(table.tableData.map((row) => row.driver)).toEqual([
      "Marta Silva",
      "Oskar Nilsson",
    ]);

    filter("status", []);
    expect(table.tableData).toHaveLength(3);
  });

  it("keeps the active sort when column selections change", () => {
    const table = new FilterColumnsTableComponent();
    const sortEvent = new CustomEvent("tdsSort", {
      cancelable: true,
      detail: { columnKey: "driver", sortingDirection: "desc" as const },
    });

    table.handleSort(sortEvent);
    expect(sortEvent.defaultPrevented).toBe(true);
    table.handleFilter(
      new CustomEvent("tdsFilter", {
        detail: { columnKey: "status", selectedValues: ["In transit"] },
      }),
    );
    expect(table.tableData.map((row) => row.driver)).toEqual([
      "Noah Berg",
      "Freya Jensen",
      "Alex Morgan",
    ]);

    table.handleFilter(
      new CustomEvent("tdsFilter", {
        detail: { columnKey: "country", selectedValues: ["Denmark"] },
      }),
    );
    expect(table.tableData.map((row) => row.driver)).toEqual(["Freya Jensen"]);
  });
});
