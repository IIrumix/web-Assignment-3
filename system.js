let foodList = [
    { name: "ข้าวผัด", type: "จานเดียว", price: 50, quantity: 0, imageURL: "https://www.ananda.co.th/blog/thegenc/wp-content/uploads/2024/09/shutterstock_2350885299-825x550.jpg" },
    { name: "ผัดกะเพรา", type: "จานเดียว", price: 50, quantity: 0, imageURL: "https://images.aws.nestle.recipes/original/494645db6798945b3c628be37b75241d_%E0%B8%81%E0%B8%B0%E0%B9%80%E0%B8%9E%E0%B8%A3%E0%B8%B2%E0%B9%80%E0%B8%88_new.jpg" },
    { name: "ต้มยำกุ้ง", type: "ของแกง", price: 120, quantity: 0, imageURL: "https://s359.kapook.com/pagebuilder/bfc6a9f5-2465-4c9b-84dc-d090e6b78d85.jpg" },
    { name: "แกงเขียวหวาน", type: "ของแกง", price: 120, quantity: 0, imageURL: "https://s359.kapook.com/pagebuilder/6ac2ddd1-f67b-44f2-bd0a-fd4ab888efd6.jpg" },
    { name: "ส้มตำ", type: "ยำ", price: 50, quantity: 0, imageURL: "https://media.komchadluek.net/uploads/images/contents/w1024/2024/06/jHaQTejmGpJ3RMBuolPK.webp?x-image-process=style/lg-webp" },
    { name: "ลอดช่อง", type: "ของหวาน", price: 30, quantity: 0, imageURL: "https://dessertsmate.com/wp-content/uploads/2023/10/157-%E0%B8%A5%E0%B8%AD%E0%B8%94%E0%B8%8A%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%81%E0%B8%B0%E0%B8%97%E0%B8%B4-%E0%B9%80%E0%B8%A1%E0%B8%99%E0%B8%B9%E0%B8%84%E0%B8%A5%E0%B8%B2%E0%B8%A2%E0%B8%A3%E0%B9%89%E0%B8%AD%E0%B8%99-%E0%B9%80%E0%B8%AA%E0%B9%89%E0%B8%99%E0%B8%99%E0%B8%B8%E0%B9%88%E0%B8%A1-%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%81%E0%B8%B0%E0%B8%97%E0%B8%B4%E0%B8%AB%E0%B8%AD%E0%B8%A1%E0%B8%AB%E0%B8%A7%E0%B8%B2%E0%B8%99%E0%B8%A1%E0%B8%B1%E0%B8%99.jpg" },
    { name: "ไก่ทอด",type:"ของทอด",price:30, quantity:0, imageURL: "https://www.maggi.co.th/sites/default/files/srh_recipes/4b051eacaae96a9a7ea48a119a04d31f.jpg"}

];

let orderedList = [];

var foodAmount = 0;
var totalBillCost = 0;

function order(food) {
    var list = document.getElementById("orderedList");
    //เติมเข้าตะกร้า
    if (foodList[food].quantity === 0) {
        foodAmount++
        displayFoodAmount();
        list.appendChild(createOrderCard(food));
    }

    foodList[food].quantity += 1;
    orderedList.push(foodList[food]);

    /*foodID.classList.remove("hidden");*/
    foodData(food);

    displayFoodQuantity();
    displayTotalBill();

    console.log(orderedList);
}

function createOrderCard(foodIndex) {
    let foodCard = document.createElement("div");
    foodCard.id = foodList[foodIndex].name;
    foodCard.className = "text-xl border-2 border-gray-300 p-4 rounded-lg mb-5";
    foodCard.innerHTML = `
        <div class="mb-3 lg:flex gap-2">
            <img src="${foodList[foodIndex].imageURL}" class="w-full lg:w-40 h-20 object-cover rounded-lg">
            <div class="pl-2 text-center lg:text-left">
                <h1 class="text-2xl">${foodList[foodIndex].name}</h1>
                <h2 class="text-sm" >${foodList[foodIndex].type}</h2>
            </div>
            <div class="ml-auto lg:text-right text-center pr-4">
                <h2 class="lg:text-xl" >${foodList[foodIndex].price} x <span id="${foodList[foodIndex].name}Quantity"></span></h2>
                <h2 class="lg:text-2xl" ><span id="${foodList[foodIndex].name}Total"></span></h2>
            </div>
        </div>
        <div class="flex gap-2">
            <button onclick="deleteBtn(${foodIndex})" class="border-2 border-gray-300 rounded-lg w-1/2 p-2 hover:bg-rose-400 hover:border-rose-400" >- ลด</button>
            <button onclick="deleteFoodBtn(${foodIndex})" class="border-4 rounded-lg w-1/2 p-2 bg-rose-300 border-rose-300 hover:bg-rose-400 hover:border-rose-400 flex justify-center"><?xml version="1.0" encoding="utf-8"?>
                <svg fill="#000000" width="25px" height="25px" viewBox="-3 -2 24 24" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMinYMin" class="jam jam-trash self-center"><path d='M6 2V1a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1h4a2 2 0 0 1 2 2v1a2 2 0 0 1-2
    2h-.133l-.68 10.2a3 3 0 0 1-2.993 2.8H5.826a3 3 0 0 1-2.993-2.796L2.137 7H2a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4zm10 2H2v1h14V4zM4.141 7l.687 10.068a1 1 0 0 0 .998.932h6.368a1 1 0 0 0 .998-.934L13.862 7h-9.72zM7 8a1 1 0 0 1 1 1v7a1 1 0 0 1-2 0V9a1 1 0 0 1 1-1zm4 0a1 1 0 0 1 1 1v7a1 1 0 0 1-2 0V9a1 1 0 0 1 1-1z'/></svg>ลบ</button>
        </div>
    `;
    return foodCard;
}

//Display
function foodData(foodNumber) {
    let showFoodQuantity = document.getElementById(foodList[foodNumber].name + "Quantity");
    showFoodQuantity.innerText = foodList[foodNumber].quantity;

    let showFoodTotal = document.getElementById(foodList[foodNumber].name + "Total");
    showFoodTotal.innerText = foodList[foodNumber].price * foodList[foodNumber].quantity + " บาท";
}

function displayFoodQuantity() {
    let showFoodQuantity = document.getElementById("allFoodQuantity")
    let allFoodQuantity = orderedList.length;
    showFoodQuantity.innerText = allFoodQuantity;
}

function displayFoodAmount() {
    let showFoodAmount = document.getElementById("foodAmount")
    showFoodAmount.innerText = foodAmount;
}

function fixFoodAmountAndDeleteCard(foodIndex) {
    var list = document.getElementById("orderedList");
    var foodID = document.getElementById(foodList[foodIndex].name);
    if (foodList[foodIndex].quantity === 0 && list.contains(foodID)) {
        foodAmount--;
        console.log("remove "+foodID)
        list.removeChild(foodID);
    } else {
        console.log("done")
    }
}

function displayTotalBill() {
    totalBillCost = 0;
    if (orderedList.length > 0) {
        for (let i = 0; i < orderedList.length; i++) {
            let cost = orderedList[i].price;
            console.log(cost);
            totalBillCost = totalBillCost + cost;
        }
    }

    let totalBill = document.getElementById("totalBill")
    totalBill.innerText = totalBillCost + " บาท";
}

function displayDataService(foodIndex) {
    if (typeof foodIndex === 'undefined') {
        for (var i = 0; i < foodList.length; i++) {
            console.log("start fix " + i);
            fixFoodAmountAndDeleteCard(i);
        }
    }
    else if (typeof foodIndex === 'number') {
        fixFoodAmountAndDeleteCard(foodIndex);
    }
    displayFoodQuantity();
    displayFoodAmount();
    displayTotalBill();
}

//Button
function deleteBtn(foodIndex) {
    let foodForDelete = foodList[foodIndex].name;

    if (foodList[foodIndex].quantity > 0) {
        let index = orderedList.findIndex(item => item.name === foodForDelete);
        orderedList.splice(index, 1);
        foodList[foodIndex].quantity -= 1;
        foodData(foodIndex);
        displayDataService(foodIndex)
        console.log(orderedList);
    }
}

function deleteFoodBtn(foodIndex) {
    let TargetFood = foodList[foodIndex].name;

    if (foodList[foodIndex].quantity > 0) {
        let index = orderedList.findIndex(item => item.name === TargetFood);
        orderedList.splice(index, foodList[foodIndex].quantity);

        foodList[foodIndex].quantity = 0;
        foodData(foodIndex);
        displayDataService(foodIndex)
        console.log(orderedList);
    }
}

function deleteAll() {
    orderedList = [];
    for (var i = 0; i < foodList.length; i++) {
        console.log(foodList[i].name + " have " + foodList[i].quantity)
        foodList[i].quantity = 0;
    }
    displayDataService();
    console.log(foodList);
    console.log(orderedList);
}

function createMenuCard(foodIndex) {
    let foodCard = document.createElement("div");
    foodCard.className = "text-xl border-2 border-gray-300 p-4 rounded-lg mb-5 ml-4 mr-4";
    foodCard.innerHTML = `
       <div class="mb-3 lg:flex gap-2">
            <img src="${foodList[foodIndex].imageURL}" class="w-full lg:w-40 h-20 object-cover rounded-lg">
            <div class="pl-2 text-center lg:text-left">
                <h1 class="text-2xl">${foodList[foodIndex].name}</h1>
                <h2 class="text-sm" >${foodList[foodIndex].type}</h2>
            </div>
            <div class="ml-auto lg:text-right text-center pr-4 pt-4">
                <h2 class="lg:text-3xl" >${foodList[foodIndex].price} บาท</h2>
            </div>
        </div>
        <button onclick="order(${foodIndex})" class="border-2  rounded-lg w-full p-2 hover:bg-gray-300 border-gray-300" >+ เพื่มลงตะกร้า</button>
    `;
    return foodCard;
}

window.onload = function () {
    let menu = document.getElementById("menu")
    for(let i=0;i<foodList.length;i++){
        menu.appendChild(createMenuCard(i));
    }

    displayFoodQuantity();
    displayFoodAmount();
    displayTotalBill();
}


