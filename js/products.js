const products = [

  {
    name:"Rice 5kg",
    price:360,
    stock:20
  },

  {
    name:"Oil 1L",
    price:145,
    stock:10
  }

];

const table = document.getElementById("productTable");

products.forEach((item)=>{

  table.innerHTML += `

    <tr>

      <td class="p-3">${item.name}</td>

      <td>₹${item.price}</td>

      <td>${item.stock}</td>

    </tr>

  `;

});