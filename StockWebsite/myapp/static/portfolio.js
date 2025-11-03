async function loadPortfolio(){
    showPortfolioGraph();
    showPortfolioBreakdown();
    //showPortfolioHistory();
}

async function showPortfolioGraph(length = "1y"){

    username = localStorage.getItem("username");
    if (!username){
        //window.location.href = window.location.origin + "/login";
        username = "AdamStuart"; // TODO remove testing username
        //return;
    }

    const res = await fetch(window.location.origin + "/getPortfolioTimeSeries?username="+username+"&length="+length);
    var raw = await res.json();

    const ctx = document.getElementById('portfolio_graph');

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Object.keys(raw),
                datasets: [
                {
                    label: 'Price',
                    data: raw,
                    borderWidth: 1
                }]
        },
        options: {
            animation: false,
            scales: {
                y: {
                            beginAtZero: true
                }
            }
        }
    });
}




async function showPortfolioHistory(username){
    username = localStorage.getItem("username");
    if (!username){
        //window.location.href = window.location.origin + "/login";
        username = "AdamStuart"
    }

    const response = await fetch(window.location.origin + "/getPortfolioHistory?username="+username);
    var raw_data = await response.json();
    console.log(raw_data.portfolio);

    outer = document.getElementById("portfolio_breakdown");

    data = raw_data.portfolio;

    console.log(data[0]);
    for (var i = 0, l = data.length; i < l; i++) {
        var inner = document.createElement('div');
        inner.className = 'portfolio_item';
        // TODO change from purchase_price to current_price
        inner.innerHTML = "<h3>" + data[i].ticker + "</h3><p>Shares: " + data[i].quantity + "</p><p>Purchase Price: $" + data[i].purchase_price.toFixed(2) + "</p><p>Total Value: $" + (data[i].quantity * data[i].purchase_price).toFixed(2) + "</p>";
        outer.appendChild(inner);
    }
}


async function showPortfolioBreakdown(username){
}