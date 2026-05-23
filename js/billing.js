const products = [

  {
    id:1,
    name:"Rice 5kg",
    price:360
  },

  {
    id:2,
    name:"Oil 1L",
    price:145
  }

];

let cart = [];

const productList =
document.getElementById("productList");

products.forEach((item)=>{

  productList.innerHTML += `

    <div class="bg-white p-5 rounded-2xl shadow">

      <h1 class="text-2xl font-bold">
        ${item.name}
      </h1>

      <h2 class="text-orange-500 text-2xl mt-3">
        ₹${item.price}
      </h2>

      <button
      onclick="addToCart(${item.id})"
      class="bg-orange-500 text-white px-5 py-2 rounded-xl mt-5">

        Add To Cart

      </button>

    </div>

  `;

});

function addToCart(id){

  const product = products.find(
    item => item.id === id
  );

  cart.push(product);

  displayCart();

}

function displayCart(){

  const cartItems =
  document.getElementById("cartItems");

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item)=>{

    total += item.price;

    cartItems.innerHTML += `

      <div class="flex justify-between mb-3">

        <p>${item.name}</p>

        <p>₹${item.price}</p>

      </div>

    `;

  });

  document.getElementById("total")
  .innerText = total;

}