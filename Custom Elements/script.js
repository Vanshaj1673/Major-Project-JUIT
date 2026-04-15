import { Table } from "./components/Table.js";

customElements.define("styled-table", Table);

const newData = [
    ["8831", "dcode", "Australia"],
    ["6605", "red.square", "United States"]
];

customElements.whenDefined("styled-table").then(() => {
    const userTable = document.getElementById("users");
    userTable.data = newData;
});
