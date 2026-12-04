
const laptops = [
{name:"HP Pavilion 15",price:65000,processor:"Intel Core i5",ram:16,storage:"512GB SSD",display:"15.6 inch",battery:8,weight:1.75},
{name:"Dell Inspiron 15",price:58000,processor:"Intel Core i5",ram:8,storage:"512GB SSD",display:"15.6 inch",battery:7,weight:1.65},
{name:"ASUS Vivobook 15",price:55000,processor:"AMD Ryzen 5",ram:16,storage:"512GB SSD",display:"15.6 inch",battery:9,weight:1.70},
{name:"Lenovo IdeaPad Slim 5",price:72000,processor:"AMD Ryzen 7",ram:16,storage:"1TB SSD",display:"14 inch",battery:10,weight:1.46}
];
const laptop1 = document.getElementById("laptop1");
const laptop2 = document.getElementById("laptop2");
const compareBtn = document.getElementById("compareBtn");
const comparison = document.getElementById("comparison");
const error = document.getElementById("error");
laptops.forEach((laptop,index) => {
const option1 = document.createElement("option");
const option2 = document.createElement("option");
option1.value = index;
option2.value = index;
option1.textContent = laptop.name;
option2.textContent = laptop.name;
laptop1.appendChild(option1);
laptop2.appendChild(option2);
});
compareBtn.addEventListener("click",compareLaptops);
function compareLaptops() {
comparison.innerHTML = "";
error.textContent = "";
if(laptop1.value === "" || laptop2.value === "") {
error.textContent = "Please select both laptops before comparing.";
return;
}
if(laptop1.value === laptop2.value) {
error.textContent = "Please select two different laptops.";
return;
}
const first = laptops[Number(laptop1.value)];
const second = laptops[Number(laptop2.value)];
const features = [
{label:"Price",key:"price",format:value => "₹" + value.toLocaleString("en-IN"),better:"lower"},
{label:"Processor",key:"processor",format:value => value},
{label:"RAM",key:"ram",format:value => value + " GB",better:"higher"},
{label:"Storage",key:"storage",format:value => value},
{label:"Display",key:"display",format:value => value},
{label:"Battery life",key:"battery",format:value => value + " hours",better:"higher"},
{label:"Weight",key:"weight",format:value => value + " kg",better:"lower"}
];
const heading = document.createElement("h2");
heading.className = "result-title";
heading.textContent = "Your comparison";
const wrapper = document.createElement("div");
wrapper.className = "table-wrap";
const table = document.createElement("table");
const header = document.createElement("tr");
["Feature",first.name,second.name].forEach(name => {
const th = document.createElement("th");
th.textContent = name;
header.appendChild(th);
});
table.appendChild(header);
features.forEach(feature => {
const row = document.createElement("tr");
const label = document.createElement("td");
label.textContent = feature.label;
row.appendChild(label);
const firstCell = document.createElement("td");
const secondCell = document.createElement("td");
firstCell.textContent = feature.format(first[feature.key]);
secondCell.textContent = feature.format(second[feature.key]);
if(feature.better && first[feature.key] !== second[feature.key]) {
const firstWins = feature.better === "lower" ? first[feature.key] < second[feature.key] : first[feature.key] > second[feature.key];
if(firstWins) {
firstCell.classList.add("winner");
} else {
secondCell.classList.add("winner");
}
}
row.appendChild(firstCell);
row.appendChild(secondCell);
table.appendChild(row);
});
wrapper.appendChild(table);
comparison.appendChild(heading);
comparison.appendChild(wrapper);
}
