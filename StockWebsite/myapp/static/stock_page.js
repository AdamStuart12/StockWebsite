//TODO round prices to 2 decimal places


async function loadStockInfo(){
    await showGraph();
    await loadBuySellInfo();
}


async function showGraph(interval = "1week", start_date = "0000-00-00") {
    //var ticker = localStorage.getItem("Ticker");

    const urlParams = new URLSearchParams(window.location.search);
    const ticker = urlParams.get('ticker');

    var d = new Date();
    if (start_date === "0000-00-00") {
        start_date = (d.getFullYear()-2) + "-" + String(d.getMonth()+1).padStart(2, '0') + "-" + String(d.getDate()).padStart(2, '0');
        //console.log(start_date);
    }


    //const response = await fetch("http://127.0.0.1:8000/stockData?ticker=" + ticker);
    const response = await fetch(window.location.origin + "/getStockTimeseries?ticker="+ticker+"&interval="+interval+"&start_date="+start_date);
    var raw_data = await response.json();
    //console.log(raw_data);

    //raw_data = {'meta': {'symbol': 'AAPL', 'interval': '1month', 'currency': 'USD', 'exchange_timezone': 'America/New_York', 'exchange': 'NASDAQ', 'mic_code': 'XNGS', 'type': 'Common Stock'}, 'values': [{'datetime': '2022-11-01', 'open': '155.080002', 'high': '155.45000', 'low': '134.38000', 'close': '148.029999', 'volume': '1724847700'}, {'datetime': '2022-12-01', 'open': '148.21001', 'high': '150.92000', 'low': '125.87000', 'close': '129.92999', 'volume': '1675731200'}, {'datetime': '2023-01-01', 'open': '130.28000', 'high': '147.23000', 'low': '124.17000', 'close': '144.28999', 'volume': '1443652500'}, {'datetime': '2023-02-01', 'open': '143.97000', 'high': '157.38000', 'low': '141.32001', 'close': '147.41000', 'volume': '1307198900'}, {'datetime': '2023-03-01', 'open': '146.83000', 'high': '165', 'low': '143.89999', 'close': '164.89999', 'volume': '1520266600'}, {'datetime': '2023-04-01', 'open': '164.27000', 'high': '169.85001', 'low': '159.78000', 'close': '169.67999', 'volume': '969709700'}, {'datetime': '2023-05-01', 'open': '169.28000', 'high': '179.35001', 'low': '164.31000', 'close': '177.25', 'volume': '1275155500'}, {'datetime': '2023-06-01', 'open': '177.70000', 'high': '194.48000', 'low': '176.92999', 'close': '193.97000', 'volume': '1297101100'}, {'datetime': '2023-07-01', 'open': '193.78000', 'high': '198.23000', 'low': '186.60001', 'close': '196.45000', 'volume': '996066400'}, {'datetime': '2023-08-01', 'open': '196.24001', 'high': '196.73000', 'low': '171.96001', 'close': '187.87000', 'volume': '1322439400'}, {'datetime': '2023-09-01', 'open': '189.49001', 'high': '189.98000', 'low': '167.62000', 'close': '171.21001', 'volume': '1337586600'}, {'datetime': '2023-10-01', 'open': '171.22000', 'high': '182.34000', 'low': '165.67000', 'close': '170.77000', 'volume': '1172719600'}, {'datetime': '2023-11-01', 'open': '171', 'high': '192.92999', 'low': '170.12000', 'close': '189.95000', 'volume': '1099586100'}, {'datetime': '2023-12-01', 'open': '190.33000', 'high': '199.62000', 'low': '187.45000', 'close': '192.53000', 'volume': '1062774800'}, {'datetime': '2024-01-01', 'open': '187.14999', 'high': '196.38000', 'low': '180.17000', 'close': '184.39999', 'volume': '1187219300'}, {'datetime': '2024-02-01', 'open': '183.99001', 'high': '191.050003', 'low': '179.25', 'close': '180.75', 'volume': '1161627000'}, {'datetime': '2024-03-01', 'open': '179.55000', 'high': '180.53000', 'low': '168.49001', 'close': '171.48000', 'volume': '1432782800'}, {'datetime': '2024-04-01', 'open': '171.19000', 'high': '178.36000', 'low': '164.080002', 'close': '170.33000', 'volume': '1245717000'}, {'datetime': '2024-05-01', 'open': '169.58000', 'high': '193', 'low': '169.11000', 'close': '192.25', 'volume': '1336537700'}, {'datetime': '2024-06-01', 'open': '192.89999', 'high': '220.20000', 'low': '192.14999', 'close': '210.62000', 'volume': '1723984500'}, {'datetime': '2024-07-01', 'open': '212.089996', 'high': '237.23000', 'low': '211.92000', 'close': '222.080002', 'volume': '1153099800'}, {'datetime': '2024-08-01', 'open': '224.37000', 'high': '232.92000', 'low': '196', 'close': '229', 'volume': '1122667000'}, {'datetime': '2024-09-01', 'open': '228.55000', 'high': '233.089996', 'low': '213.92000', 'close': '233', 'volume': '1232140300'}, {'datetime': '2024-10-01', 'open': '229.52000', 'high': '237.49001', 'low': '221.33000', 'close': '225.91000', 'volume': '930736000'}, {'datetime': '2024-11-01', 'open': '220.97000', 'high': '237.81000', 'low': '219.71001', 'close': '237.33000', 'volume': '891640600'}, {'datetime': '2024-12-01', 'open': '237.27000', 'high': '260.10001', 'low': '237.16000', 'close': '250.42000', 'volume': '977916100'}, {'datetime': '2025-01-01', 'open': '248.92999', 'high': '249.10001', 'low': '219.38000', 'close': '236', 'volume': '1200291700'}, {'datetime': '2025-02-01', 'open': '229.99001', 'high': '250', 'low': '225.70000', 'close': '241.84000', 'volume': '862272300'}, {'datetime': '2025-03-01', 'open': '241.78999', 'high': '244.029999', 'low': '208.42000', 'close': '222.13000', 'volume': '1115239500'}, {'datetime': '2025-04-01', 'open': '219.81000', 'high': '225.19000', 'low': '169.21001', 'close': '212.5', 'volume': '1606488200'}, {'datetime': '2025-05-01', 'open': '209.080002', 'high': '214.56000', 'low': '193.25', 'close': '200.85001', 'volume': '1195728200'}, {'datetime': '2025-06-01', 'open': '200.28000', 'high': '207.39000', 'low': '195.070007', 'close': '205.17000', 'volume': '1100409300'}, {'datetime': '2025-07-01', 'open': '206.67000', 'high': '216.23000', 'low': '206.14000', 'close': '207.57001', 'volume': '1079935600'}, {'datetime': '2025-08-01', 'open': '210.87000', 'high': '235.12000', 'low': '201.5', 'close': '232.14000', 'volume': '1218079100'}, {'datetime': '2025-09-01', 'open': '229.25', 'high': '241.32001', 'low': '226.97000', 'close': '239.69000', 'volume': '212890100'}], 'status': 'ok'};
    data = raw_data.values;

    const ctx = document.getElementById('stock_data');

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map(row => row.datetime),
                datasets: [
                {
                    label: 'Close',
                    data: data.map(row => row.close),
                    borderWidth: 1
                },
                {
                    label: 'High',
                    data: data.map(row => row.high),
                    borderWidth: 1,
                    showLine: false
                },
                {
                    label: 'Low',
                    data: data.map(row => row.low),
                    borderWidth: 1,
                    showLine: false
                }]
        },
        options: {
            animation: false,
            scales: {
                y: {
                            beginAtZero: true // TODO add toggle button
                }
            }
        }
    });
}

async function loadBuySellInfo(){

    const urlParams = new URLSearchParams(window.location.search);
    const ticker = urlParams.get('ticker');
    console.log("1");
    if (!ticker){
        document.getElementById("quantity_owned").innerHTML = "Ticker not found";
        return;
    }
 
    var username = localStorage.getItem("username");
    if (!username){
        //window.location.href = window.location.origin + "/login";
        username = "AdamStuart"; // TODO remove testing username
        //return;
    }

    const res = await fetch(window.location.origin + "/getBuySellInfo?username="+username+"&ticker="+ticker);
    var raw = await res.json();
    
    console.log(raw);

    if (raw.status === "success"){
        var quantity_owned = raw.quantity_owned;
        var current_price = raw.current_price;
        var stock_name = raw.name;
        var cash = raw.cash;

        // Set titles
        document.getElementById('stock_name_title').innerText = ticker + " -- " + stock_name;
        document.getElementById('stock_price_title').innerHTML = "Current Price: <span id='price_span'>$" + current_price + "</span>";
        
        // Set buy info
        document.getElementById('current_price_label').innerText = "Current Price: $" + current_price;
        document.getElementById('cash_available_label').innerText = "Available Cash: $" + cash;
        var max_buyable = Math.floor(cash / current_price);
        document.getElementById('max_buyable_label').innerText = "Maximum Buyable: " + max_buyable;
        document.getElementById('buy_quantity_input').max = max_buyable;
        
        // Set sell info
        document.getElementById('owned_quantity_label').innerText = "Stocks Owned: " + quantity_owned;
        document.getElementById('sell_quantity_input').max = quantity_owned;
    
    } else if (raw.status === "no_portfolio"){
        document.getElementById('owned_quantity').innerText = "Error No Port";
    } else if (raw.status === "neagtive_quantity"){
        document.getElementById('owned_quantity').innerText = "Error -Quan";
    }



}



async function buySellStock(quantity) {

    const urlParams = new URLSearchParams(window.location.search);
    const ticker = urlParams.get('ticker');
    console.log("1");
    if (!ticker){
        document.getElementById("quantity_owned").innerHTML = "Ticker not found";
        return;
    }
 
    var username = localStorage.getItem("username");
    if (!username){
        //window.location.href = window.location.origin + "/login";
        username = "AdamStuart"; // TODO remove testing username
        //return;
    }

    const response = await fetch(window.location.origin + "/loginUser", {
        method: "POST",
        headers: { "X-CSRFToken": csrftoken,
                   'Accept': 'application/json, text/plain, */*',
                   'Content-Type': 'application/json'
                },
        body: JSON.stringify({
            username: username,
            password: password,
        }),
    });
}

async function sellStock() {
    var quantity = document.getElementById("sell_quantity_input").value;

    var max = document.getElementById("sell_quantity_input").max

    console.log(quantity);
    console.log(typeof quantity);

    if (quantity == 0 || quantity == "") {
        alert("Sell quantity cannot be 0, and cannot contain letters");
        return;
    }
    
    if (quantity > max) {
        alert("The maximum you can sell is " + max);
        return;
    }



}

async function buyStock() {

}