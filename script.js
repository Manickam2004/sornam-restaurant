// EMAIL CONFIGURATION:
const EMAILJS_PUBLIC_KEY = "fk77crmvJU8AxllaE";
const EMAILJS_SERVICE_ID = "SORNAM_msewl48";
const EMAILJS_TEMPLATE_ID = "template_3xru6le";

function emailServiceReady(){
 return window.emailjs &&
  !EMAILJS_PUBLIC_KEY.startsWith("YOUR_") &&
  !EMAILJS_SERVICE_ID.startsWith("YOUR_") &&
  !EMAILJS_TEMPLATE_ID.startsWith("YOUR_");
}
async function sendSornamWelcomeEmail(customerEmail){
 if(!customerEmail) return {sent:false,reason:"missing-email"};
 if(!emailServiceReady()) return {sent:false,reason:"not-configured"};
 try{
  await emailjs.send(EMAILJS_SERVICE_ID,EMAILJS_TEMPLATE_ID,{
   to_email:customerEmail,
   hotel_name:"SORNAM",
   hotel_location:"Chennai, Tamil Nadu",
   hotel_phone:"+91 84899 06532",
   hotel_upi:"manickamlunix@okaxis",
   hotel_email:"manickamlunix@gmail.com",
   message:"Thank you for choosing SORNAM! We are happy to serve you."
  });
  return {sent:true};
 }catch(error){
  console.error("SORNAM confirmation email failed:",error);
  return {sent:false,reason:"send-failed"};
 }
}
if(window.emailjs && !EMAILJS_PUBLIC_KEY.startsWith("YOUR_")){
 emailjs.init({publicKey:EMAILJS_PUBLIC_KEY});
}

const STORAGE={cart:'foodora_cart_v2',orders:'foodora_orders_v2',foods:'foodora_foods_v2',coupon:'foodora_coupon_v2'};
const defaultFoods=[
{id:1,name:'Classic Masala Dosa',category:'South Indian',type:'veg',price:90,rating:4.8,desc:'Crispy golden dosa with potato masala and chutneys.',image:'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=80'},
{id:2,name:'Mini Idli Sambar',category:'South Indian',type:'veg',price:75,rating:4.7,desc:'Soft mini idlis served with flavourful hot sambar.',image:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80'},
{id:3,name:'Chicken Dum Biryani',category:'Biryani',type:'nonveg',price:220,rating:4.9,desc:'Aromatic basmati rice layered with spiced chicken.',image:'https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=700&q=80'},
{id:4,name:'Veg Fried Rice',category:'Rice & Noodles',type:'veg',price:150,rating:4.5,desc:'Wok-tossed rice with fresh vegetables and sauces.',image:'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=80'},
{id:5,name:'Cheese Burger',category:'Fast Food',type:'veg',price:160,rating:4.6,desc:'Toasted bun, cheese, crisp lettuce and house sauce.',image:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80'},
{id:6,name:'Margherita Pizza',category:'Fast Food',type:'veg',price:249,rating:4.7,desc:'Classic pizza with mozzarella, basil and tomato.',image:'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=700&q=80'},
{id:7,name:'Grilled Chicken',category:'Starters',type:'nonveg',price:260,rating:4.8,desc:'Juicy grilled chicken with herbs and spices.',image:'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=80'},
{id:8,name:'Chocolate Brownie',category:'Desserts',type:'veg',price:110,rating:4.9,desc:'Rich chocolate brownie with a soft fudgy centre.',image:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80'},
{id:9,name:'Fresh Lime Mojito',category:'Drinks',type:'veg',price:85,rating:4.5,desc:'Refreshing lime, mint and sparkling soda.',image:'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=700&q=80'},
{id:10,name:'Paneer Butter Masala',category:'North Indian',type:'veg',price:210,rating:4.8,desc:'Paneer cubes in a creamy tomato butter gravy.',image:'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80'},
{id:11,name:'Chicken Noodles',category:'Rice & Noodles',type:'nonveg',price:180,rating:4.6,desc:'Stir-fried noodles with chicken and vegetables.',image:'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=700&q=80'},
{id:12,name:'Vanilla Ice Cream',category:'Desserts',type:'veg',price:70,rating:4.4,desc:'Classic creamy vanilla ice cream.',image:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=80'},
{id:13,name:'Sweet Beeda',category:'Desserts',type:'veg',price:10,rating:4.9,desc:'Refreshing traditional sweet beeda paan filled with gulkand and spices.',image:'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80'}
];
function read(key,fallback){try{const v=localStorage.getItem(key);return v?JSON.parse(v):fallback}catch(e){return fallback}}
function save(key,value){localStorage.setItem(key,JSON.stringify(value))}
let foods=read(STORAGE.foods,defaultFoods),cart=read(STORAGE.cart,[]),orders=read(STORAGE.orders,[]),activeCategory='All',couponApplied=read(STORAGE.coupon,false),adminTab='orders';
const categories=['All',...new Set(foods.map(f=>f.category))];
const money=n=>'₹'+Number(n).toFixed(2).replace(/\.00$/,'');
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(msg){const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),2400)}
function showModal(id){document.getElementById(id).classList.add('show');document.body.style.overflow='hidden'}
function closeModal(id){document.getElementById(id).classList.remove('show');if(!document.querySelector('.modal-backdrop.show'))document.body.style.overflow=''}
function backdropClose(e,id){if(e.target.id===id)closeModal(id)}
function renderCategories(){const el=document.getElementById('categories');const cats=['All',...new Set(foods.map(f=>f.category))];el.innerHTML=cats.map(c=>`<button class="category ${activeCategory===c?'active':''}" onclick="chooseCategory('${escapeHTML(c)}')">${escapeHTML(c)}</button>`).join('')}
function chooseCategory(c){activeCategory=c;renderCategories();renderFoods()}
function renderFoods(){
 const q=document.getElementById('searchInput').value.toLowerCase().trim(),type=document.getElementById('typeFilter').value,sort=document.getElementById('sortFilter').value;
 let list=foods.filter(f=>(activeCategory==='All'||f.category===activeCategory)&&(type==='all'||f.type===type)&&(`${f.name} ${f.category} ${f.desc}`.toLowerCase().includes(q)));
 if(sort==='low')list.sort((a,b)=>a.price-b.price);if(sort==='high')list.sort((a,b)=>b.price-a.price);if(sort==='rating')list.sort((a,b)=>b.rating-a.rating);
 document.getElementById('menuCount').textContent=foods.length;
 document.getElementById('foodGrid').innerHTML=list.length?list.map(f=>`<article class="food-card"><div class="food-photo"><img loading="lazy" src="${escapeHTML(f.image)}" alt="${escapeHTML(f.name)}" onerror="this.src='https://placehold.co/600x400/fff1e8/b8491b?text=Food'"><span class="food-label ${f.type}">${f.type==='veg'?'● VEG':'● NON-VEG'}</span></div><div class="food-info"><div class="food-title-row"><h3>${escapeHTML(f.name)}</h3><span class="food-price">${money(f.price)}</span></div><p>${escapeHTML(f.desc)}</p><div class="food-bottom"><span class="rating">★ ${Number(f.rating).toFixed(1)} · ${escapeHTML(f.category)}</span><button class="add-btn" onclick="addToCart(${f.id})">+ Add</button></div></div></article>`).join(''):'<div class="empty-state">No dishes found. Try another search or category.</div>';
}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});save(STORAGE.cart,cart);updateCartCount();toast('Added to your cart!')}
function updateCartCount(){document.getElementById('cartCount').textContent=cart.reduce((s,x)=>s+x.qty,0)}
function cartDetails(){return cart.map(x=>({...x,food:foods.find(f=>f.id===x.id)})).filter(x=>x.food)}
function totals(){const subtotal=cartDetails().reduce((s,x)=>s+x.food.price*x.qty,0),discount=couponApplied&&subtotal>=299?subtotal*.10:0,delivery=subtotal===0||subtotal>=499?0:30,tax=(subtotal-discount)*.05;return{subtotal,discount,delivery,tax,total:subtotal-discount+delivery+tax}}
function summaryHTML(){const t=totals();return `<div class="summary"><div class="summary-line"><span>Subtotal</span><b>${money(t.subtotal)}</b></div><div class="summary-line"><span>Discount</span><b style="color:var(--green)">− ${money(t.discount)}</b></div><div class="summary-line"><span>Delivery</span><b>${t.delivery?money(t.delivery):'FREE'}</b></div><div class="summary-line"><span>Estimated tax (5%)</span><b>${money(t.tax)}</b></div><div class="summary-line total"><span>Total</span><b>${money(t.total)}</b></div></div>`}
function openCart(){renderCart();showModal('cartModal')}
function renderCart(){
 const items=cartDetails(),el=document.getElementById('cartContent');
 if(!items.length){el.innerHTML='<div class="empty-state">Your cart is empty.<br><br><a class="btn btn-primary" href="#menu" onclick="closeModal(&quot;cartModal&quot;)">Explore menu</a></div>';return}
 el.innerHTML=`<div class="cart-list">${items.map(x=>`<div class="cart-item"><img src="${escapeHTML(x.food.image)}" alt=""><div><h4>${escapeHTML(x.food.name)}</h4><small>${money(x.food.price)} each</small><div class="qty"><button onclick="changeQty(${x.id},-1)">−</button><b>${x.qty}</b><button onclick="changeQty(${x.id},1)">+</button><button class="remove" onclick="removeCart(${x.id})">Remove</button></div></div><b>${money(x.food.price*x.qty)}</b></div>`).join('')}</div><div class="coupon-row"><input id="couponInput" placeholder="Coupon code (FOOD10)" value="${couponApplied?'FOOD10':''}"><button class="btn btn-dark" onclick="applyCoupon()">Apply</button></div>${summaryHTML()}<button class="btn btn-primary" style="width:100%;margin-top:15px" onclick="goCheckout()">Proceed to Checkout →</button>`;
}
function changeQty(id,delta){const x=cart.find(i=>i.id===id);if(!x)return;x.qty+=delta;if(x.qty<=0)cart=cart.filter(i=>i.id!==id);save(STORAGE.cart,cart);updateCartCount();renderCart()}
function removeCart(id){cart=cart.filter(i=>i.id!==id);save(STORAGE.cart,cart);updateCartCount();renderCart()}
function applyCoupon(){const code=(document.getElementById('couponInput')?.value||'').trim().toUpperCase();if(code==='FOOD10'&&totals().subtotal>=299){couponApplied=true;save(STORAGE.coupon,true);toast('10% discount applied!')}else if(code==='FOOD10'){toast('Add items worth ₹299 to use this coupon.');return}else{couponApplied=false;save(STORAGE.coupon,false);toast('Invalid coupon code.')}renderCart()}
function goCheckout(){if(!cartDetails().length){toast('Your cart is empty.');return}closeModal('cartModal');document.getElementById('checkoutSummary').innerHTML=summaryHTML();document.getElementById('checkoutTotal').textContent=money(totals().total);toggleOnlinePayment();showModal('checkoutModal')}
function toggleOnlinePayment(){
 const online=document.querySelector('[name="payment"]:checked')?.value==='Online UPI';
 const box=document.getElementById('onlinePaymentBox');if(!box)return;
 box.style.display=online?'block':'none';
 if(online){
  const amount=totals().total,upi='manickamlunix@okaxis';
  const uri=`upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent('SORNAM')}&am=${amount.toFixed(2)}&cu=INR&tn=${encodeURIComponent('SORNAM Food Order')}`;
  document.getElementById('upiAmount').textContent=money(amount);
  document.getElementById('upiQr').src='https://api.qrserver.com/v1/create-qr-code/?size=260x260&data='+encodeURIComponent(uri);
  document.getElementById('upiPaid').checked=false;
 }
}
document.getElementById('checkoutForm').addEventListener('submit',async e=>{
 e.preventDefault();if(!cartDetails().length){toast('Your cart is empty.');closeModal('checkoutModal');return}
 const name=document.getElementById('custName').value.trim(),phone=document.getElementById('custPhone').value.trim(),address=document.getElementById('custAddress').value.trim();
 if(!/^[0-9]{10}$/.test(phone)){toast('Enter a valid 10-digit mobile number.');return}
 const selectedPayment=document.querySelector('[name="payment"]:checked').value;
 if(selectedPayment==='Online UPI'&&!document.getElementById('upiPaid').checked){toast('Please complete the UPI payment and tick the confirmation box.');return}
 const t=totals(),order={id:'FD'+Date.now().toString().slice(-8),name,phone,address,email:document.getElementById('custEmail').value.trim(),note:document.getElementById('orderNote').value.trim(),type:document.querySelector('[name="orderType"]:checked').value,payment:selectedPayment,paymentStatus:selectedPayment==='Online UPI'?'Customer marked as paid (not verified)':'Pending / Pay on delivery',items:cartDetails().map(x=>({id:x.id,name:x.food.name,price:x.food.price,qty:x.qty,image:x.food.image})),subtotal:t.subtotal,discount:t.discount,delivery:t.delivery,tax:t.tax,total:t.total,status:'Order Placed',created:new Date().toISOString()};
 orders.unshift(order);save(STORAGE.orders,orders);const emailResult=await sendSornamWelcomeEmail(order.email);cart=[];couponApplied=false;save(STORAGE.cart,cart);save(STORAGE.coupon,false);updateCartCount();closeModal('checkoutModal');e.target.reset();toggleOnlinePayment();toast(emailResult.sent?'Order placed! Confirmation email sent.':emailResult.reason==='not-configured'?'Order placed! Email service setup is still pending.':'Order placed! Email could not be sent; please check the email settings.');renderOrders();showModal('ordersModal');
});
const statuses=['Order Placed','Preparing','Ready for Pickup','Out for Delivery','Delivered'];
function renderOrders(){
 const el=document.getElementById('ordersContent');
 if(!orders.length){el.innerHTML='<div class="empty-state">You have not placed any orders yet.</div>';return}
 el.innerHTML=orders.map(o=>{const idx=statuses.indexOf(o.status);return `<div class="order-card"><div class="order-top"><div><b>Order #${escapeHTML(o.id)}</b><div style="font-size:11px;color:#888;margin-top:4px">${new Date(o.created).toLocaleString()}</div></div><span class="status ${o.status==='Delivered'?'delivered':''}">${escapeHTML(o.status)}</span></div><p style="font-size:12px;color:#777;margin-top:10px">${o.items.map(i=>`${escapeHTML(i.name)} × ${i.qty}`).join(', ')}</p><div style="display:flex;justify-content:space-between;margin-top:10px;font-size:13px"><span>${escapeHTML(o.type)} · ${escapeHTML(o.payment)}</span><b>${money(o.total)}</b></div><div class="track-steps">${statuses.map((s,i)=>`<div class="track-step ${i<=idx?'done':''}">${s}</div>`).join('')}</div></div>`}).join('');
}
function openOrders(){renderOrders();showModal('ordersModal')}
function openAdmin(){renderAdmin();showModal('adminModal')}
function renderAdmin(){
 const revenue=orders.reduce((s,o)=>s+o.total,0);
 document.getElementById('adminStats').innerHTML=`<div class="stat"><small>Total orders</small><b>${orders.length}</b></div><div class="stat"><small>Menu items</small><b>${foods.length}</b></div><div class="stat"><small>Order value</small><b>${money(revenue)}</b></div>`;
 document.querySelectorAll('.admin-tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===adminTab));
 const panel=document.getElementById('adminPanel');
 if(adminTab==='orders'){
 panel.innerHTML=orders.length?`<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead><tbody>${orders.map(o=>`<tr><td>${escapeHTML(o.id)}</td><td>${escapeHTML(o.name)}<br>${escapeHTML(o.phone)}</td><td>${o.items.map(i=>`${escapeHTML(i.name)} ×${i.qty}`).join('<br>')}</td><td>${money(o.total)}</td><td><select onchange="updateOrderStatus('${o.id}',this.value)">${statuses.map(s=>`<option ${o.status===s?'selected':''}>${s}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty-state">No customer orders yet.</div>';
 }else if(adminTab==='foods'){
 panel.innerHTML=`<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Food</th><th>Category</th><th>Type</th><th>Price</th><th>Actions</th></tr></thead><tbody>${foods.map(f=>`<tr><td>${escapeHTML(f.name)}</td><td>${escapeHTML(f.category)}</td><td>${f.type}</td><td>${money(f.price)}</td><td><button class="btn btn-light" style="padding:6px 9px;font-size:11px" onclick="editFood(${f.id})">Edit</button> <button class="btn btn-outline" style="padding:6px 9px;font-size:11px;color:#c33" onclick="deleteFood(${f.id})">Delete</button></td></tr>`).join('')}</tbody></table></div>`;
 }else{
 panel.innerHTML=`<form id="foodForm" onsubmit="saveFood(event)"><input type="hidden" id="foodId"><div class="field-grid"><div class="field"><label>Food name *</label><input id="foodName" required></div><div class="field"><label>Price (₹) *</label><input id="foodPrice" type="number" min="1" required></div><div class="field"><label>Category *</label><input id="foodCategory" required placeholder="e.g. Biryani"></div><div class="field"><label>Food type</label><select id="foodType"><option value="veg">Veg</option><option value="nonveg">Non-veg</option></select></div><div class="field full"><label>Description</label><input id="foodDesc"></div><div class="field full"><label>Image URL</label><input id="foodImage" type="url" placeholder="https://..."></div></div><button class="btn btn-primary" type="submit">Save Food Item</button> <button class="btn btn-outline" type="button" onclick="clearFoodForm()">Clear</button></form>`;
 }
}
function setAdminTab(tab){adminTab=tab;renderAdmin()}
function updateOrderStatus(id,status){const o=orders.find(x=>x.id===id);if(o){o.status=status;save(STORAGE.orders,orders);renderAdmin();toast('Order status updated.')}}
function editFood(id){const f=foods.find(x=>x.id===id);if(!f)return;adminTab='add';renderAdmin();document.getElementById('foodId').value=f.id;document.getElementById('foodName').value=f.name;document.getElementById('foodPrice').value=f.price;document.getElementById('foodCategory').value=f.category;document.getElementById('foodType').value=f.type;document.getElementById('foodDesc').value=f.desc;document.getElementById('foodImage').value=f.image;document.getElementById('foodName').focus()}
function clearFoodForm(){document.getElementById('foodForm').reset();document.getElementById('foodId').value=''}
function saveFood(e){e.preventDefault();const id=Number(document.getElementById('foodId').value),name=document.getElementById('foodName').value.trim(),price=Number(document.getElementById('foodPrice').value),category=document.getElementById('foodCategory').value.trim(),type=document.getElementById('foodType').value,desc=document.getElementById('foodDesc').value.trim(),image=document.getElementById('foodImage').value.trim()||'https://placehold.co/600x400/fff1e8/b8491b?text=Food';if(!name||!category||price<=0)return toast('Enter valid food details.');if(id){foods=foods.map(f=>f.id===id?{...f,name,price,category,type,desc,image}:f)}else{foods.push({id:Date.now(),name,price,category,type,desc,rating:4.5,image})}save(STORAGE.foods,foods);activeCategory='All';renderCategories();renderFoods();renderAdmin();toast('Food menu saved successfully.')}
function deleteFood(id){if(!confirm('Delete this food item?'))return;foods=foods.filter(f=>f.id!==id);cart=cart.filter(x=>x.id!==id);save(STORAGE.foods,foods);save(STORAGE.cart,cart);updateCartCount();renderCategories();renderFoods();renderAdmin();toast('Food item deleted.')}
document.getElementById('searchInput').addEventListener('input',renderFoods);
document.getElementById('typeFilter').addEventListener('change',renderFoods);
document.getElementById('sortFilter').addEventListener('change',renderFoods);
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('navLinks').classList.toggle('open'));
document.querySelectorAll('#navLinks a').forEach(a=>a.addEventListener('click',()=>document.getElementById('navLinks').classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
renderCategories();renderFoods();updateCartCount();renderOrders();
