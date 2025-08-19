const clothingStock = [
  {
    id: "1",
    color: "red",
    category: "men shirt",
    item: "Regular Fit Men Shirt",
    inStock: true,
  },
  {
    id: "2",
    color: "green",
    category: "women shirt",
    item: "Slim Fit Women Shirt",
    inStock: true,
  },
  {
    id: "3",
    color: "blue",
    category: "men shirt",
    item: "Oversized Men Shirt",
    inStock: false,
  },
  {
    id: "4",
    color: "yellow",
    category: "men tshirt",
    item: "Regular Fit Men Tshirt",
    inStock: false,
  },

  {
    id: "5",
    color: "magenta",
    category: "women jeans",
    item: "Ankle Lenght Women Jeans",
    inStock: true,
  },
  {
    id: "6",
    color: "yellow",
    category: "men shirt",
    item: "Casual Fit Men Shirt",
    inStock: true,
  },
  {
    id: "7",
    color: "green",
    category: "men jeans",
    item: "Carrot Fit Men Jeans",
    inStock: true,
  },
  {
    id: "8",
    color: "red",
    category: "women shirt",
    item: "Casual Fit Women Shirt",
    inStock: false,
  },
];

const men_list = document.getElementById("men_list");
const women_list = document.getElementById("women_list");
const stock_list = document.getElementById("stock_list");

clothingStock.forEach((cloth) => {
  if (cloth.category === "men shirt" && cloth.inStock) {
    const li = document.createElement("li");
    li.textContent = `${cloth.item} (${cloth.color})`;
    men_list.appendChild(li);
  } else if (cloth.category === "women shirt") {
    const li = document.createElement("li");
    li.textContent = `${cloth.item} (${cloth.color})`;
    women_list.appendChild(li);
  }
  // Always push in-stock items into stock_list
  if (cloth.inStock) {
    const li = document.createElement("li");
    li.textContent = `${cloth.category} | ${cloth.color} | ${cloth.item}`;
    stock_list.appendChild(li);
  }
});
