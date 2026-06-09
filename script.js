const dashboardData = {

    day:{
        revenue:"₹15,000",
        orders:"45",
        customers:"20",
        products:"85",
        sales:[2000,3000,2500,4000,3500,5000]
    },

    week:{
        revenue:"₹75,000",
        orders:"180",
        customers:"95",
        products:"85",
        sales:[10000,12000,15000,11000,13000,14000]
    },

    month:{
        revenue:"₹1,25,000",
        orders:"350",
        customers:"220",
        products:"85",
        sales:[12000,18000,15000,25000,30000,35000]
    }

};

const salesChart = new Chart(
document.getElementById("salesChart"),
{
    type:"line",
    data:{
        labels:["Jan","Feb","Mar","Apr","May","Jun"],
        datasets:[{
            label:"Sales",
            data:dashboardData.month.sales,
            borderColor:"#4f46e5",
            borderWidth:3,
            tension:0.4
        }]
    },
    options:{
        responsive:true
    }
}
);

new Chart(
document.getElementById("pieChart"),
{
    type:"pie",
    data:{
        labels:[
            "Electronics",
            "Fashion",
            "Books",
            "Sports"
        ],
        datasets:[{
            data:[40,25,20,15],
            backgroundColor:[
                "#4f46e5",
                "#22c55e",
                "#f97316",
                "#06b6d4"
            ]
        }]
    }
}
);

function updateDashboard(type){

    document.getElementById("revenue").innerText =
        dashboardData[type].revenue;

    document.getElementById("orders").innerText =
        dashboardData[type].orders;

    document.getElementById("customers").innerText =
        dashboardData[type].customers;

    document.getElementById("products").innerText =
        dashboardData[type].products;

    salesChart.data.datasets[0].data =
        dashboardData[type].sales;

    salesChart.update();
}