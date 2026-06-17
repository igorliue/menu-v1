const menuData = [
  { name: "本季必推", color: "#d48a37", items: [
    { name: "莓好相遇", description: "草莓系人氣推薦", prices: { medium: 130 } },
    { name: "神仙奶茶", description: "招牌奶香茶飲", prices: { medium: 65 } },
    { name: "經典檸檬紅茶", description: "茶香與檸檬酸甜平衡", prices: { medium: 65 } },
    { name: "許慶良奶酪鮮奶茶", description: "滑順奶酪結合鮮奶茶", prices: { medium: 75 } },
    { name: "莓好脆戀", description: "莓果風味特調", prices: { medium: 120 } },
    { name: "莓好時光", description: "大杯限定更划算", prices: { medium: 85, large: 110 } },
    { name: "莓好花漾", description: "酸甜花果香", prices: { medium: 85 } },
    { name: "台灣鮮榨柳橙綠", description: "鮮榨果汁融合綠茶", prices: { medium: 65, large: 100 } }
  ]},
  { name: "暖冬推薦", color: "#d86d47", items: [
    { name: "暖薑黑糖紅茶", description: "暖胃辛香，建議熱飲", prices: { medium: 60 } },
    { name: "暖薑黑糖奶茶", description: "薑味與奶香結合", prices: { medium: 70 } },
    { name: "芋頭鮮奶金飽飽", description: "芋頭控首選", prices: { medium: 90 } },
    { name: "紫米紅豆金飽飽", description: "飽足感十足的暖甜飲", prices: { medium: 90 } },
    { name: "桂圓紅棗茶", description: "溫潤系養生茶飲", prices: { medium: 60 } },
    { name: "許慶良桂圓鮮奶茶", description: "冬季熱銷鮮奶茶", prices: { medium: 70 } },
    { name: "許慶良芋頭鮮奶", description: "濃郁芋頭與鮮奶", prices: { medium: 70 } },
    { name: "許慶良芋頭鮮奶綠", description: "芋頭結合清爽綠茶", prices: { medium: 70 } },
    { name: "許慶良紫米紅豆鮮奶", description: "暖心冬季限定", prices: { medium: 70 } },
    { name: "許慶良MINI芋頭鮮奶", description: "迷你杯輕鬆喝", prices: { medium: 50, large: 70 } },
    { name: "許慶良鮮奶茶", description: "基本款鮮奶茶", prices: { medium: 50, large: 60 } },
    { name: "許慶良鮮奶茶珍珠", description: "加珍珠更有口感", prices: { medium: 50, large: 60 } },
    { name: "許慶良觀音拿鐵", description: "焙香茶底搭鮮奶", prices: { medium: 50, large: 60 } },
    { name: "許慶良珍珠鮮奶拿鐵", description: "人氣配料組合", prices: { medium: 50, large: 60 } },
    { name: "許慶良鮮奶珍重", description: "重奶香版本", prices: { medium: 70 } }
  ]},
  { name: "我挺農一代", color: "#47693e", items: [
    { name: "天天5蔬果汁", description: "水果與蔬果均衡補給", prices: { medium: 65 } },
    { name: "繽紛水果茶", description: "多層次果香", prices: { medium: 75 } },
    { name: "芭樂檸檬", description: "果香清新", prices: { medium: 65, large: 100 } },
    { name: "芭樂梅", description: "芭樂與梅子風味", prices: { medium: 65, large: 100 } },
    { name: "番茄梅", description: "酸甜回甘", prices: { medium: 65, large: 100 } },
    { name: "翡翠檸檬", description: "經典不敗款", prices: { medium: 65, large: 100 } },
    { name: "綠翡翠", description: "翠綠茶感，清爽順口", prices: { medium: 65 } },
    { name: "許慶良鮮乳", description: "936ml 瓶裝", prices: { bottle: 119 } }
  ]},
  { name: "特調", color: "#8c4d63", items: [
    { name: "百年蜜仙草", description: "仙草甘甜香氣", prices: { large: 55, bottle: 90 } },
    { name: "蘋果醋冰茶", description: "果醋系爽口特調", prices: { large: 50, bottle: 80 } },
    { name: "蔓越莓冰醋", description: "酸甜莓果風味", prices: { large: 50, bottle: 80 } },
    { name: "養樂多綠茶", description: "乳酸系清爽口感", prices: { large: 50, bottle: 80 } },
    { name: "冬瓜檸檬", description: "冬瓜甜香結合檸檬", prices: { large: 65, bottle: 100 } },
    { name: "薑美粒", description: "帶薑香的特殊口感", prices: { large: 65, bottle: 100 } },
    { name: "金桔粒脆纖果", description: "脆感果粒更有層次", prices: { large: 50, bottle: 100 } },
    { name: "蘋果多輕飲", description: "輕盈果香系", prices: { large: 70, bottle: 105 } }
  ]},
  { name: "鮮搾", color: "#c99a2f", items: [
    { name: "總戀檸檬", description: "手工鮮榨檸檬飲", prices: { large: 65, bottle: 100 } },
    { name: "鮮百香果綠", description: "百香果與綠茶組合", prices: { large: 65, bottle: 100 } },
    { name: "百香愛玉", description: "滑嫩愛玉配百香", prices: { large: 65, bottle: 100 } },
    { name: "檸檬愛玉", description: "經典鮮果愛玉", prices: { large: 65, bottle: 100 } },
    { name: "甘蔗凍飲", description: "甘蔗清甜風味", prices: { large: 70, bottle: 105 } },
    { name: "鮮搾葡萄柚綠", description: "葡萄柚果香鮮明", prices: { large: 70, bottle: 105 } },
    { name: "蜂蜜檸檬", description: "蜂蜜與檸檬平衡酸甜", prices: { large: 65 } }
  ]},
  { name: "奶茶", color: "#6b4a35", items: [
    { name: "奶茶", description: "經典奶茶", prices: { medium: 40, large: 50, bottle: 80 } },
    { name: "珍珠奶茶", description: "Q 彈珍珠口感", prices: { medium: 40, large: 50, bottle: 80 } },
    { name: "百年仙草凍奶茶", description: "仙草凍加奶茶", prices: { medium: 40, large: 50, bottle: 80 } }
  ]},
  { name: "輕果飲", color: "#cf7b92", items: [
    { name: "百香輕果飲", description: "輕盈果香系飲品", prices: { large: 40, bottle: 70 } },
    { name: "葡萄柚輕果飲", description: "清爽柚香", prices: { large: 45, bottle: 75 } }
  ]}
];
const categoryFilter = document.querySelector("#categoryFilter");
const searchInput = document.querySelector("#searchInput");
const menuCategories = document.querySelector("#menuCategories");
const template = document.querySelector("#drinkCardTemplate");
const cartItems = document.querySelector("#cartItems");
const totalQty = document.querySelector("#totalQty");
const subtotal = document.querySelector("#subtotal");
const submitOrderBtn = document.querySelector("#submitOrderBtn");
const orderOutput = document.querySelector("#orderOutput");
const sizeLabels = { medium: "中杯", large: "大杯", bottle: "分享瓶" };
const cart = [];
const formatPrice = (value) => `$${value}`;
const getAvailableSizes = (prices) => Object.entries(prices).filter(([, value]) => typeof value === "number");
function populateCategoryFilter() { menuData.forEach((category) => { const option = document.createElement("option"); option.value = category.name; option.textContent = category.name; categoryFilter.appendChild(option); }); }
function renderMenu() {
  const keyword = searchInput.value.trim();
  const categoryValue = categoryFilter.value;
  menuCategories.innerHTML = "";
  const filteredCategories = menuData.filter((category) => categoryValue === "all" || category.name === categoryValue).map((category) => ({ ...category, items: category.items.filter((item) => item.name.includes(keyword)) })).filter((category) => category.items.length > 0);
  filteredCategories.forEach((category) => {
    const section = document.createElement("section");
    section.className = "category-section";
    const header = document.createElement("div");
    header.className = "category-header";
    header.style.background = category.color;
    header.innerHTML = `<h2>${category.name}</h2><span>${category.items.length} 款</span>`;
    const body = document.createElement("div");
    body.className = "category-body";
    category.items.forEach((item) => {
      const card = template.content.firstElementChild.cloneNode(true);
      card.querySelector(".drink-name").textContent = item.name;
      card.querySelector(".drink-desc").textContent = item.description;
      const sizes = getAvailableSizes(item.prices);
      card.querySelector(".drink-price").textContent = sizes.map(([size, price]) => `${sizeLabels[size]} ${formatPrice(price)}`).join(" / ");
      const sizeSelect = card.querySelector(".size-select");
      sizes.forEach(([size, price]) => {
        const option = document.createElement("option");
        option.value = size;
        option.textContent = `${sizeLabels[size]} ${formatPrice(price)}`;
        option.dataset.price = price;
        sizeSelect.appendChild(option);
      });
      card.querySelector(".add-btn").addEventListener("click", () => {
        const qty = Number(card.querySelector(".qty-input").value) || 1;
        const selectedSize = sizeSelect.value;
        const toppingSelect = card.querySelector(".topping-select");
        const toppingLabel = toppingSelect.options[toppingSelect.selectedIndex].textContent;
        const toppingFee = Number(toppingSelect.value);
        const basePrice = Number(sizeSelect.selectedOptions[0].dataset.price);
        cart.push({
          id: `${Date.now()}-${Math.random()}`,
          name: item.name,
          size: sizeLabels[selectedSize],
          sugar: card.querySelector(".sugar-select").value,
          ice: card.querySelector(".ice-select").value,
          topping: toppingLabel,
          qty,
          unitPrice: basePrice + toppingFee
        });
        renderCart();
      });
      body.appendChild(card);
    });
    section.append(header, body);
    menuCategories.appendChild(section);
  });
  if (!filteredCategories.length) menuCategories.innerHTML = '<div class="empty-state">找不到符合條件的飲品。</div>';
}
function renderCart() {
  if (!cart.length) {
    cartItems.className = "cart-items empty-state";
    cartItems.textContent = "尚未加入任何飲品。";
    totalQty.textContent = "0";
    subtotal.textContent = "$0";
    return;
  }
  cartItems.className = "cart-items";
  cartItems.innerHTML = "";
  let qtySum = 0, subtotalSum = 0;
  cart.forEach((item) => {
    qtySum += item.qty;
    subtotalSum += item.qty * item.unitPrice;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `<div class="cart-item-top"><strong>${item.name}</strong><button class="remove-btn" data-id="${item.id}">刪除</button></div><div class="cart-item-meta"><span>${item.size}</span><span>${item.sugar}</span><span>${item.ice}</span><span>${item.topping}</span></div><div class="cart-item-top"><span>${item.qty} 杯 × ${formatPrice(item.unitPrice)}</span><strong>${formatPrice(item.qty * item.unitPrice)}</strong></div>`;
    row.querySelector(".remove-btn").addEventListener("click", (event) => {
      const id = event.currentTarget.dataset.id;
      const index = cart.findIndex((entry) => entry.id === id);
      if (index >= 0) {
        cart.splice(index, 1);
        renderCart();
      }
    });
    cartItems.appendChild(row);
  });
  totalQty.textContent = String(qtySum);
  subtotal.textContent = formatPrice(subtotalSum);
}
function createOrderSummary() {
  if (!cart.length) {
    orderOutput.value = "目前沒有品項，請先加入飲料。";
    return;
  }
  const lines = ["大苑子線上訂單", "------------------------------"];
  let grandTotal = 0;
  cart.forEach((item, index) => {
    const lineTotal = item.qty * item.unitPrice;
    grandTotal += lineTotal;
    lines.push(`${index + 1}. ${item.name}｜${item.size}｜${item.sugar}｜${item.ice}｜${item.topping}｜${item.qty}杯｜${formatPrice(lineTotal)}`);
  });
  lines.push("------------------------------");
  lines.push(`總杯數：${cart.reduce((sum, item) => sum + item.qty, 0)} 杯`);
  lines.push(`總金額：${formatPrice(grandTotal)}`);
  lines.push("請將此摘要複製給店家或接續串接後端 API。");
  orderOutput.value = lines.join("`n");
}
searchInput.addEventListener("input", renderMenu);
categoryFilter.addEventListener("change", renderMenu);
submitOrderBtn.addEventListener("click", createOrderSummary);
populateCategoryFilter();
renderMenu();
renderCart();
