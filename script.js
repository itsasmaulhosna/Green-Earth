const categoriesConatiner = document.getElementById('categories-container');
const treeContainer = document.getElementById('treeContainer');
const loddingSpinner = document.getElementById('loddingSpinner');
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
                  class='h-48 w-full object-cover'
                />
              </figure>
              <div class="card-body">
                <h2 class="card-title">${tree.name}</h2>
                <p class="line-clamp-2">
                  A card component has a figure, a body part, and inside body
                  there are title and actions parts
                </p>
                <div class="badge badge-success">${tree.category}</div>
                <div class="flex justify-center items-center gap-5">
                  <h2 class="text-xl font-bold text-[#4ade80]">$${tree.price}</h2>
                  <button class="btn btn-primary">Buy Now</button>
                </div>
              </div>
            </div> 
    `;
    treeContainer.append(card);
  });
}
loadTrees();
loadCatagories();
