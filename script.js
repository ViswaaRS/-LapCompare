
const laptops = [
    {
        name: "HP Pavilion 15",
        price: 65000,
        processor: "Intel Core i5",
        ram: 16,
        storage: "512GB SSD",
        display: "15.6 inch",
        battery: 8,
        weight: 1.75
    },
    {
        name: "Dell Inspiron 15",
        price: 58000,
        processor: "Intel Core i5",
        ram: 8,
        storage: "512GB SSD",
        display: "15.6 inch",
        battery: 7,
        weight: 1.65
    },
    {
        name: "ASUS Vivobook 15",
        price: 55000,
        processor: "AMD Ryzen 5",
        ram: 16,
        storage: "512GB SSD",
        display: "15.6 inch",
        battery: 9,
        weight: 1.70
    },
    {
        name: "Lenovo IdeaPad Slim 5",
        price: 72000,
        processor: "AMD Ryzen 7",
        ram: 16,
        storage: "1TB SSD",
        display: "14 inch",
        battery: 10,
        weight: 1.46
    },
    {
        name: "Acer Aspire 5",
        price: 48000,
        processor: "Intel Core i3",
        ram: 8,
        storage: "512GB SSD",
        display: "15.6 inch",
        battery: 6,
        weight: 1.80
    }
];
const laptop1 = document.getElementById("laptop1");
const laptop2 = document.getElementById("laptop2");
const compareBtn = document.getElementById("compareBtn");
const comparison = document.getElementById("comparison");
const error = document.getElementById("error");
for (let i = 0; i < laptops.length; i++) {
    let option1 = document.createElement("option");
    let option2 = document.createElement("option");
    option1.value = i;
    option2.value = i;
    option1.textContent = laptops[i].name;
    option2.textContent = laptops[i].name;
    laptop1.appendChild(option1);
    laptop2.appendChild(option2);
}
compareBtn.addEventListener("click", compareLaptops);
function compareLaptops() {
    let index1 = laptop1.value;
    let index2 = laptop2.value;
    if (index1 === "" || index2 === "") {
        error.textContent = "Please select both laptops.";
        comparison.innerHTML = "";
        return;
    }
    if (index1 === index2) {
        error.textContent = "Please select two different laptops.";
        comparison.innerHTML = "";
        return;
    }
    error.textContent = "";
    let first = laptops[index1];
    let second = laptops[index2];
    let table = document.createElement("table");
    let heading = document.createElement("tr");
    let heading1 = document.createElement("th");
    let heading2 = document.createElement("th");
    let heading3 = document.createElement("th");
    heading1.textContent = "Features";
    heading2.textContent = first.name;
    heading3.textContent = second.name;
    heading.appendChild(heading1);
    heading.appendChild(heading2);
    heading.appendChild(heading3);
    table.appendChild(heading);
    const features = ["price", "processor", "ram", "storage", "display", "battery", "weight"];
    const labels = ["Price", "Processor", "RAM", "Storage", "Display", "Battery Life", "Weight"];
    for (let i = 0; i < features.length; i++) {
        let key = features[i];
        let value1 = first[key];
        let value2 = second[key];
        let row = document.createElement("tr");
        let cell1 = document.createElement("td");
        let cell2 = document.createElement("td");
        let cell3 = document.createElement("td");
        cell1.textContent = labels[i];
        if (key === "price") {
            value1 = "₹" + value1.toLocaleString("en-IN");
            value2 = "₹" + value2.toLocaleString("en-IN");
        } else if (key === "ram") {
            value1 = value1 + " GB";
            value2 = value2 + " GB";
        } else if (key === "battery") {
            value1 = value1 + " Hours";
            value2 = value2 + " Hours";
        } else if (key === "weight") {
            value1 = value1 + " kg";
            value2 = value2 + " kg";
        }
        cell2.textContent = value1;
        cell3.textContent = value2;
        if (key === "price" || key === "weight") {
            if (first[key] < second[key]) {
                cell2.classList.add("winner");
            } else if (second[key] < first[key]) {
                cell3.classList.add("winner");
            }
        } else if (key === "ram" || key === "battery") {
            if (first[key] > second[key]) {
                cell2.classList.add("winner");
            } else if (second[key] > first[key]) {
                cell3.classList.add("winner");
            }
        }
        row.appendChild(cell1);
        row.appendChild(cell2);
        row.appendChild(cell3);
        table.appendChild(row);
    }
    comparison.innerHTML = "";
    comparison.appendChild(table);
}
