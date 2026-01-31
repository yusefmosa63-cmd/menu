var menuItems= [
{
name:"LASAL CHEESE",
price:"$12.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "7.jpg"
}
,
{
name:"JUMBO CRAB SHRIMP",
price:"$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "8.jpg"
}
,
{
name:"KOKTAIL JUCIE",
price:"$30.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "9.jpg"
}
,
{
name:"CAPO STEAK",
price:"$28.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "10.jpg"
}
,
{
name:"ORGANIC FRUIT SALAD",
price:"$38.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "11.jpg"
}
,
{
name:"CHEESE PIZZA",
price:"$55.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "12.jpg"
}
,
{
name:"KOFTA MEAT",
price:"$22.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "13.jpg"
}
,
{
name:"SPANISH PIES",
price:"$41.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "14.jpg"
},
{
name:"CHEESE TOST",
price:"$33.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "15.jpg"
}
,
{
name:"FRUIT SALAD",
price:"$26.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "16.jpg"
}
,
{
name:"CHICKEN SHAWARMA",
price:"$37.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "17.jpg"
}
,
{
name:"MEGA CHEESE PIZZA",
price:"$39.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image:"18.jpg"
}
]
for(i=0; i<6; i++){
    document.getElementById("left").innerHTML+=(`
    <div class="menu-item">
        <img src="${menuItems[i].image}" alt="M">
        <div>
            <h3>${menuItems[i].name} <span> ${menuItems[i].price}</span> </h3>
                <p>${menuItems[i].description}.</p>
                </div>
                </div><!-- menu-item -->
                `)
                }
                for(i=6; i<12; i++){
    document.getElementById("right").innerHTML+=(`
    <div class="menu-item">
        <img src="${menuItems[i].image}" alt="M">
        <div>
            <h3>${menuItems[i].name} <span>${menuItems[i].price}</span> </h3>
                <p>${menuItems[i].description}.</p>
                </div>
                </div>
                `)
                }