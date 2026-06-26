// ===== STEP 3 =====

// Copy Prompt
function copyPrompt(id){
  const text = document.getElementById(id);
  if(!text) return;

  navigator.clipboard.writeText(text.innerText);
  alert("Prompt Copied Successfully!");
}

// Order Button
function orderService(service, price){

const select=document.getElementById("order-service");

if(select){
select.value=service;
}

const total=document.getElementById("order-total-price");

if(total){
total.innerHTML="₹"+price;
}

location.href="#order";

}

// Dummy Functions
function calculatePriceAndQR(){}
function handleOrderSubmission(e){
e.preventDefault();
alert("Order Submitted Successfully!");
}

function handleReviewSubmission(e){
e.preventDefault();
alert("Thanks For Your Review!");
}

function trackOrder(){
alert("Tracking feature coming soon.");
}

function toggleAdminDashboard(){
alert("Admin Panel Coming Soon.");
}

function toggleChatWindow(){
alert("Chat Feature Coming Soon.");
}

function sendChatMessage(){
alert("Chat Feature Coming Soon.");
}

function handleChatKeyDown(e){
if(e.key==="Enter"){
sendChatMessage();
}
}
