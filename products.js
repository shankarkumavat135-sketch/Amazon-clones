const products = [

{id:1,
title:"Mobile Phone",
price:"₹12999",
category:"Mobile",
brand:"apple",   // ✅ ADD THIS
img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
},

{id:2,
title:"Laptop",
price:"₹45999",
category:"Electronic",
brand:"apple laptop",   // ✅ ADD THIS
img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
},

{id:3,
title:"Headphones",
price:"₹1499",
category:"Electronic",
img:"https://i.ibb.co/wZCVW4Tj/black-headphone.jpg"
},

{id:4,
title:"Smart Watch",
price:"₹1999",
category:"Watch",
img:"https://i.ibb.co/gkMvBPR/smart-watch.jpg"
},

{id:5,
title:"Shoes",
price:"₹2999",
category:"Beauty Product",
img:"https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
},

{id:6,
title:"Watch",
price:"₹2499",
category:"Watch",
img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"
},

{id:7,
title:"Watch",
price:"₹2499",
category:"Watch",
img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"
},

{id:8,
title:"Watch",
price:"₹2499",
category:"Watch",
img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"
},

{id:9,
title:"Headphone",
price:"₹4999",
category:"Electronic",
img:"https://i.ibb.co/YFQqJzSC/headphone.jpg"
},

{id:10,
title:"Oppo A15 pro-max",
price:"₹9999",
category:"Mobile",
brand:"oppo",   // ✅ ADD THIS
img:"https://i.ibb.co/99trCND2/shankar-jpeg.jpg"
},

{id:11,
title:"Drone & camera",
price:"₹1999",
category:"Electronic",
img:"https://i.ibb.co/wNX2FXsR/SSRRKK.jpg"
},

{id:12,
title:"Singer Guitar",
price:"₹5499",
category:"Guitar",
img:"https://i.ibb.co/609hG7w1/Guitar.jpg"
},

{id:13,
title:"Iphone Earbuds",
price:"₹799",
category:"Electronic",
img:"https://i.ibb.co/Lz08ggyy/Earbuds.jpg"
},

{id:14,
title:"Santiago Cowboy Boots in Beige",
price:"₹999",
category:"Boot",
img:"https://i.ibb.co/210bBsXy/Boots.jpg"
},

{id:15,
title:"Freezer",
price:"₹24999",
category:"Electronic",
img:"https://i.ibb.co/tww36Xy0/Freezer.jpg"
},

{id:16,
title:"Iphone Ipad",
price:"₹499999",
category:"Electronic",
img:"https://i.ibb.co/wh04cgqy/ipad.jpg"
},

{id:17,
title:"Remote Control Car",
price:"₹999",
category:"Toy",
img:"https://i.ibb.co/Rdw0gYX/car.jpg"
},

{id:18,
title:"Lights",
price:"₹499",
category:"Electronic",
img:"https://i.ibb.co/8D61vN0Z/lights.jpg"
},

{id:19,
title:"Vivo V40 Lite",
price:"₹35999",
category:"Mobile",
brand:"vivo",   // ✅ ADD THIS
img:"https://i.ibb.co/xK9SQzsB/vivo-v40.jpg"
},

{id:20,
title:"Vivo",
price:"₹21999",
category:"Mobile",
brand:"vivo",   // ✅ ADD THIS
img:"https://i.ibb.co/KpSDdk3s/vivo.jpg"
},

{id:21,
title:"Pent",
price:"₹699",
category:"Fashion Man",
img:"https://i.ibb.co/xqRXPkgD/pom.jpg"
},

{id:22,
title:"Pent",
price:"₹1299",
category:"Fashion Man",
img:"https://i.ibb.co/xKSXkmBb/bb.jpg"
},

{id:23,
title:"Pent",
price:"₹799",
category:"Fashion Man",
img:"https://i.ibb.co/CKkbqQk8/nnn.jpg"
},

{id:24,
title:"Pent",
price:"₹999",
category:"Fashion Man",
img:"https://i.ibb.co/N286gbZX/oo.jpg"
},

{id:25,
title:"Pent",
price:"₹559",
category:"Fashion Man",
img:"https://i.ibb.co/G31WdY6P/hhh.jpg"
},

{id:26,
title:"Pent",
price:"₹699",
category:"Fashion Man",
img:"https://i.ibb.co/Pvw6HgWg/fgf.jpg"
},

{id:27,
title:"Pent",
price:"₹1999",
category:"Fashion Man",
img:"https://i.ibb.co/fVKVfvX9/jjgjb.jpg"
},

{id:28,
title:"Pent",
price:"₹599",
category:"Fashion Man",
img:"https://i.ibb.co/ZzXWZDrR/cc.jpg"
},

{id:29,
title:"Pent",
price:"₹999",
category:"Fashion Man",
img:"https://i.ibb.co/v418HNVp/jjjvghv.jpg"
},

{id:30,
title:"Pent",
price:"₹749",
category:"Fashion Man",
brand:"levis",  // ← YE ADD KARO
img:"https://i.ibb.co/VWmBn8Mm/kk.jpg"
},

{id:31,
title:"Pent",
price:"₹899",
category:"Fashion Man",
brand:"levis",  // ← YE ADD KARO
img:"https://i.ibb.co/rW9KdQ2/kkklkjj.jpg"
},

{id:32,
title:"LCD",
price:"₹19999",
category:"Electronic",
img:"https://i.ibb.co/20BhVJWg/bb.jpg"
},

{id:33,
title:"LCD",
price:"₹24999",
category:"Electronic",
img:"https://i.ibb.co/cXsdHyv8/kk.jpg"
},

{id:34,
title:"LCD",
price:"₹27999",
category:"Electronic",
img:"https://i.ibb.co/XrfrvRF5/ll.jpg"
},

{id:35,
title:"LCD",
price:"₹30999",
category:"Electronic",
img:"https://i.ibb.co/LDDkTTry/oo.jpg"
},

{id:36,
title:"LCD",
price:"₹32999",
category:"Electronic",
img:"https://i.ibb.co/RpKWsxX8/jj.jpg"
},

{id:37,
title:"Music Player",
price:"₹4999",
category:"Electronic",
img:"https://i.ibb.co/0jYXkL6x/kkl.jpg"
},

{id:38,
title:"Music Player",
price:"₹7999",
category:"Electronic",
img:"https://i.ibb.co/ZpKvjYNb/pp.jpg"
},

{id:39,
title:"Shirt",
price:"₹599",
category:"Fashion Man",
img:"https://i.ibb.co/0yf9ThxP/ioi.jpg"
},

{id:40,
title:"Shirt",
price:"₹499",
category:"Fashion Man",
img:"https://i.ibb.co/gMQv1DMY/popo.jpg"
},

{id:41,
title:"Shirt",
price:"₹749",
category:"Fashion Man",
img:"https://i.ibb.co/LTHSMJ6/jjd.jpg"
},

{id:42,
title:"Shirt",
price:"₹699",
category:"Fashion Man",
img:"https://i.ibb.co/60VK0154/dhg.jpg"
},

{id:43,
title:"Shirt",
price:"₹649",
category:"Fashion Man",
img:"https://i.ibb.co/bjf0BLjy/ww.jpg"
},

{id:44,
title:"Shirt",
price:"₹679",
category:"Fashion Man",
img:"https://i.ibb.co/wrw3FQQR/hfjdn.jpg"
},

{id:45,
title:"T-Shirt",
price:"₹499",
category:"Fashion Man",
img:"https://i.ibb.co/pvBKDSHf/cc.jpg"
},

{id:46,
title:"T-Shirt",
price:"₹479",
category:"Fashion Man",
img:"https://i.ibb.co/cKvGGW6Q/ddd.jpg"
},

{id:47,
title:"T-Shirt",
price:"₹499",
category:"Fashion Man",
img:"https://i.ibb.co/1fHXVTBZ/gb.jpg"
},

{id:48,
title:"T-Shirt",
price:"₹599",
category:"Fashion Man",
img:"https://i.ibb.co/XfsG18dp/ggg.jpg"
},

{id:49,
title:"T-Shirt",
price:"₹599",
category:"Fashion Man",
img:"https://i.ibb.co/0pGDRxNN/ghj.jpg"
},

{id:50,
title:"T-Shirt",
price:"₹449",
category:"Fashion Man",
img:"https://i.ibb.co/zVrHHdkq/kkm.jpg"
},

{id:51,
title:"T-Shirt",
price:"₹399",
category:"Fashion Man",
img:"https://i.ibb.co/B5m2MXJk/mm.jpg"
},

{id:52,
title:"T-Shirt",
price:"₹559",
category:"Fashion Man",
img:"https://i.ibb.co/XZp2cMNF/njn.jpg"
},

{id:53,
title:"T-Shirt",
price:"₹799",
category:"Fashion Man",
img:"https://i.ibb.co/3YT6M1m6/sss.jpg"
},

{id:54,
title:"T-Shirt",
price:"₹599",
category:"Fashion Man",
img:"https://i.ibb.co/fGS5nDbB/uu.jpg"
},

{id:55,
title:"T-Shirt",
price:"₹679",
category:"Fashion Man",
img:"https://i.ibb.co/6JtCN0dh/yy.jpg"
},

{id:56,
title:"Shervani",
price:"₹1199",
category:"Fashion Man",
img:"https://i.ibb.co/xtzq30jj/ash.jpg"
},

{id:57,
title:"Shervani",
price:"₹1499",
category:"Fashion Man",
img:"https://i.ibb.co/gMG7dzc6/hjhjbj.jpg"
},

{id:58,
title:"Shervani",
price:"₹1999",
category:"Fashion Man",
img:"https://i.ibb.co/jv5SHXmM/ioiolklkm.jpg"
},

{id:59,
title:"Shervani",
price:"₹2199",
category:"Fashion Man",
img:"https://i.ibb.co/JF8xQvG9/mmnjnj.jpg"
},

{id:60,
title:"Shervani",
price:"₹1799",
category:"Fashion Man",
img:"https://i.ibb.co/Xk5kYGq7/ttt.jpg"
},

{id:61,
title:"OPPO Reno 15 5G",
price:"₹46999",
category:"Mobile",
brand:"oppo",   // ✅ ADD THIS
img:"https://i.ibb.co/rRF8tgGd/bcndhc-bx.jpg"
},

{id:62,
title:"OPPO Reno 12 Pro 5G",
price:"₹50999",
category:"Mobile",
brand:"oppo",   // ✅ ADD THIS
img:"https://i.ibb.co/RpMRqBst/abvfghcg.jpg"
},

{id:63,
title:"OPPO F31 Pro+ 5G",
price:"₹35999",
category:"Mobile",
brand:"oppo",   // ✅ ADD THIS
img:"https://i.ibb.co/JwQ89Myz/asbxvcdgdng.jpg"
},

{id:64,
title:"Galaxy S26 Ultra 5G",
price:"₹169999",
category:"Mobile",
brand:"samsung",   // ✅ ADD THIS
img:"https://i.ibb.co/ZpFwHTy2/adxcfvghb.jpg"
},

{id:65,
title:"Galaxy A16 5G",
price:"₹20999",
category:"Mobile",
brand:"samsung",   // ✅ ADD THIS
img:"https://i.ibb.co/SD9P5dJd/axfzcfgfvhvb.jpg"
},

{id:66,
title:"iPhone 17 Pro Max",
price:"₹150999",
category:"Mobile",
brand:"apple",   // ✅ ADD THIS
img:"https://i.ibb.co/TMRBCn9L/anbhgvfty.jpg"
},

{id:67,
title:"iPhone 14 Pro Max",
price:"₹135999",
category:"Mobile",
brand:"apple",   // ✅ ADD THIS
img:"https://i.ibb.co/GvKRTJkS/afsgxvdfs.jpg"
},

{id:68,
title:"OnePlus 15",
price:"₹80999",
category:"Mobile",
brand:"oneplus",   // ✅ ADD THIS
img:"https://i.ibb.co/q3x0jnk3/asdwerfgh.jpg"
},

{id:69,
title:"OnePlus 13",
price:"₹53999",
category:"Mobile",
brand:"oneplus",   // ✅ ADD THIS
img:"https://i.ibb.co/W4MX5HnK/ashdsnxhd.jpg"
},

{id:70,
title:"OPPO K14x 5G",
price:"₹18499",
category:"Mobile",
brand:"oppo",   // ✅ ADD THIS
img:"https://i.ibb.co/mr5gvvDJ/axcvbnbnmkj.jpg"
},

{id:71,
title:"",
price:"₹",
category:"",
img:""
},


];

const productContainer = document.getElementById("allProducts");

function displayProducts(productList){

productContainer.innerHTML = "";

productList.forEach(function(product){

productContainer.innerHTML += `
<div class="product-box ${product.category}" onclick="openProduct(${product.id})">

<img src="${product.img}">

<h4>${product.title}</h4>

<p>${product.price}</p>

<button onclick="event.stopPropagation(); buyProduct('${product.title}','${product.price}','${product.img}')">
Buy Now
</button>

</div>
`;

});

}

displayProducts(products);


