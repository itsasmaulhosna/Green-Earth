const categoriesConatiner = document.getElementById('categories-container');
const treeContainer = document.getElementById('treeContainer');
const loddingSpinner = document.getElementById('loddingSpinner');
const allTrees = document.getElementById('allTreesbtn');
const treeDetails = document.getElementById('tree-details-modal');
const treeTitle = document.getElementById('modalTitle');
const treeImg = document.getElementById('modalImage');
const treeCategory = document.getElementById('modalCategory');
const treeDescription = document.getElementById('modalDescription');
const treePrice = document.getElementById('modalPrice');
const cartContainer = document.getElementById('card-container');
const totalPrice = document.getElementById('total-price');
const emptyCart = document.getElementById('emptyCart');
let cart = [];
let total = 0;
function showLodding() {
  loddingSpinner.classList.remove('hidden');
}
function hideLodding() {
  loddingSpinner.classList.add('hidden');
  //   treeContainer.innerHTML = '';
}
// categories
async function loadCatagories() {
  const res = await fetch(
    'https://openapi.programming-hero.com/api/categories',
  );
  const data = await res.json();
  //   console.log(data);

  //   console.log(categoriesConatiner);
  data.categories.forEach((category) => {
    // console.log(category);
    const btn = document.createElement('button');
    btn.className = 'btn btn-outline w-full';
    btn.textContent = category.category_name;
    btn.onclick = () => selectCategory(category.id, btn);
    categoriesConatiner.append(btn);
  });
}
async function selectCategory(categoryId, btn) {
  showLodding();

  const allBtn = document.querySelectorAll(
    '#categories-container button,#allTreesbtn',
  );
  // console.log(allBtn);
  allBtn.forEach((btn) => {
    btn.classList.remove('btn-primary');
    btn.classList.add('btn-outline');
  });
  btn.classList.add('btn-primary');
  btn.classList.remove('btn-outline');
  treeContainer.innerHTML = '';
  const res = await fetch(
    `https://openapi.programming-hero.com/api/category/${categoryId}`,
  );
  const data = await res.json();
  console.log(data);
  displayTrees(data.plants);
  hideLodding();
}
allTrees.addEventListener('click', () => {
  const allBtn = document.querySelectorAll(
    '#categories-container button,#allTreesbtn',
  );
  allBtn.forEach((btn) => {
    btn.classList.remove('btn-primary');
    btn.classList.add('btn-outline');
  });
  allTrees.classList.add('btn-primary');
  allTrees.classList.remove('btn-outline');
  loadTrees();
});

// tree
async function loadTrees() {
  showLodding();

  const res = await fetch('https://openapi.programming-hero.com/api/plants');
  const data = await res.json();
  hideLodding();
  displayTrees(data.plants);
}
function displayTrees(trees) {
  console.log(trees);
  trees.forEach((tree) => {
    console.log(tree);
    const card = document.createElement('div');
    card.innerHTML = `
    <div class="card bg-base-100 shadow-sm">
              <figure>
                <img
                  src='${tree.image}'
                  alt="${tree.name}"
                  onclick='openTreeModals(${tree.id})'
                  class='h-48 w-full object-cover cursor-pointer'
                />
              </figure>
              <div class="card-body">
                <h2 class="card-title cursor-pointer" onclick='openTreeModals(${tree.id})'>${tree.name}</h2>
                <p class="line-clamp-2">
                  A card component has a figure, a body part, and inside body
                  there are title and actions parts
                </p>
                <div class="badge badge-success">${tree.category}</div>
                <div class="flex justify-center items-center gap-5">
                  <h2 class="text-xl font-bold text-[#4ade80]">$${tree.price}</h2>
                  <button class="btn btn-primary" onclick="addtoCart(${tree.id},'${tree.name}',${tree.price})">Cart</button>
                </div>
              </div>
            </div> 
    `;
    treeContainer.append(card);
  });
}
async function openTreeModals(treeId) {
  const res = await fetch(
    `https://openapi.programming-hero.com/api/plant/${treeId}`,
  );
  const data = await res.json();
  const plantDetaills = data.plants;
  treeTitle.textContent = plantDetaills.name;
  treeImg.src = plantDetaills.image;
  treeCategory.textContent = plantDetaills.category;
  treeDescription.textContent = plantDetaills.description;
  treePrice.textContent = plantDetaills.price;
  // console.log(plantDetaills, 'data');
  // console.log(treeId);
  treeDetails.showModal();
}
function addtoCart(id, name, price) {
  console.log(id, name, price, 'add to Cart');
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id,
      name,
      price,
      quantity: 1,
    });
  }

  updateCart();
}
function updateCart() {
  cartContainer.innerHTML = '';
  if (cart.length === 0) {
    emptyCart.classList.remove('hidden');
    total.innerText = `$${0}`;
    return;
  } else {
    emptyCart.classList.add('hidden');
  }
  cart.forEach((item) => {
    total += item.price * item.quantity;
    const cartItem = document.createElement('div');
    cartItem.innerHTML = `
    <div class="card card-body bg-slate-100">
                            <div class="flex justify-between items-center">
                                <div>
                                    <h2>${item.name}</h2>
                                    <p> $${item.price} × ${item.quantity}</p>
                                </div>
                                <button class="btn btn-ghost" onclick="remove (${item.id})">X</button>
                            </div>
                            <p class="text-right font-semibold text-xl">${item.price * item.quantity}</p>
                        </div> 
    `;
    cartContainer.append(cartItem);
  });
  totalPrice.innerText = total;
}
function remove(id) {
  const updateCartElement = cart.filter((item) => item.id !== id);
  cart = updateCartElement;
  updateCart();
}

loadTrees();
loadCatagories();
