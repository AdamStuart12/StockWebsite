from django.shortcuts import render, HttpResponse
from django.http import JsonResponse
import bcrypt
from ast import literal_eval
import datetime
from dateutil import parser

import requests

from .models import Portfolio
from .models import Account


APIkey = "cadf638b2618484cbcb8e686ac52fe46" # TODO move to env variable

#TODO clearn all prints and console logs
#TODO error handling for API requests
#TODO toglgle buttons for graph spread
#TODO graph different timeframes
#TODO make sure all JS variables use var/let/const
#TODO add loading icon when fetching data
#TODO search functionality

#Maybe TODO ETFs, Commodities, Crypto etc


# Create your views here.
def home(request):
    #return HttpResponse("hello world!")
    mydata = Portfolio.objects.filter(account_id="AdamStuart").values()
    print(mydata)
    return render(request, "login.html")
    #return FileResponse(open("index.html", "rb"))

def portfolio(request):
    return render(request, "portfolio.html")

def stockList(request):
    stocks = requests.get("https://api.twelvedata.com/stocks?exchange=NASDAQ").json()
    #print(stocks)
    #print(stocks.keys())
    return render(request, "stock_list.html", stocks)

def getPortfolioHistory(request):
    username = request.GET.get("username")
    mydata = Portfolio.objects.filter(account_id=username).values()
    if mydata:
        mydata = mydata[0] # get value from queryset
        portfolio = literal_eval(mydata.get("portfolio"))
        #print(portfolio)
        return JsonResponse({"status": "success", "portfolio": portfolio})
    else:
        return JsonResponse({"status": "no_portfolio"})
    
def getPortfolioTimeSeries(request):
    # TODO add API param to include latest stock price, check twelvedata docs

    username = request.GET.get("username")
    length = request.GET.get("length")
    date = datetime.datetime.now()
    year = date.year
    month = date.month
    day = date.day
    
    if length == "1y":
        year -= 1
        interval = "1week"
    elif length == "6m":
        month -= 6
        interval = "1week"
    elif length == "3m":
        month -= 3
        interval = "1day"
    elif length == "1m":
        month -= 1
        interval = "1day"
    elif length == "1w":
        day -= 7
        interval = "1h"
    elif length == "1d":
        day -= 1
        interval = "15min"
    start_date = f"{year}-{month}-{day} {date.hour}:{date.minute}:00"
    print(start_date)
    print(interval)

    
    return_data = {}

    mydata = Portfolio.objects.filter(account_id=username).values()
    if mydata:
        mydata = mydata[0] # get value from queryset
        portfolio = literal_eval(mydata.get("portfolio"))
        cash = literal_eval(mydata.get("cash"))

        for stock in portfolio:
            #if stock.get("quantity") < 0:
            #    continue # skip stocks that have been sold off
            ticker = stock.get("ticker")
            data = requests.get(f"https://api.twelvedata.com/time_series?symbol={ticker}&interval={interval}&start_date={start_date}&order=asc&apikey={APIkey}").json()
            #print(data["values"][0])
            #print(stock.get("quantity"))
            #print(data["values"][1])
            for entry in data["values"]:
                time_str = entry.get("datetime")
                time = parser.parse(time_str) # time of entry, shows data for the stock at this time
                purchase_time = parser.parse(stock.get("purchase_date"))
                if time >= purchase_time: # if entry is after purchase date
                    increment = round(float(entry.get("close")) * stock.get("quantity"), 2)
                else:
                    increment = 0

                if time_str in return_data:
                    return_data[time_str] += increment
                else:
                    return_data[time_str] = increment
        
        checked = set()
        for c in cash[::-1]:
            cash_date = parser.parse(c.get("date"))
            for entry in return_data:
                if parser.parse(entry) >= cash_date and entry not in checked:
                    return_data[entry] += c.get("amount")
                    checked.add(entry)
        

        #print(return_data)

        #print(portfolio)
        return JsonResponse(return_data)
    else:
        return JsonResponse({"status": "no_portfolio"})

def viewStock(request):
    return render(request, "stock_page.html")

def getStockTimeseries(request):
    
    ticker = request.GET.get("ticker")
    interval = request.GET.get("interval")
    start_date = request.GET.get("start_date")
    data = requests.get(f"https://api.twelvedata.com/time_series?symbol={ticker}&interval={interval}&start_date={start_date}&order=asc&apikey={APIkey}").json()
    #print(data)
    #entry = Portfolio(email="test3@email.com", portfolio="[{'ticker': 'AAPL', 'quantity': 10, 'purchase_price': 150, 'purchase_date': '2023-01-01'}, {'ticker': 'GOOGL', 'quantity': 5, 'purchase_price': 2800, 'purchase_date': '2023-02-16'}]")
    #entry.save()
    return JsonResponse(data)

def getBuySellInfo(request):
    username = request.GET.get("username")
    ticker = request.GET.get("ticker")
    buySellInfo = getStockHoldingInfo(ticker, username)

    if buySellInfo.get("status") == "success":
        mydata = Portfolio.objects.filter(account_id=username).values()
        if mydata:
            mydata = mydata[0] # get value from queryset
            cash = literal_eval(mydata.get("cash"))[-1]
            buySellInfo["cash"] = cash.get("amount")

    return JsonResponse(buySellInfo)


def getStockHoldingInfo(ticker, username):
    
    mydata = Portfolio.objects.filter(account_id=username).values()
    quantity = 0
    if mydata:
        mydata = mydata[0] # get value from queryset
        portfolio = literal_eval(mydata.get("portfolio"))

        for stock in portfolio: # count total quantity of the stock in portfolio
            if stock.get("ticker") == ticker:
                quantity += stock.get("quantity")

        if quantity >= 0:
            data = requests.get(f"https://api.twelvedata.com/quote?symbol={ticker}&apikey={APIkey}").json()
            print(data)
            return {"status": "success", "quantity_owned": quantity, "current_price": data.get("close"), "name": data.get("name"), "ticker": ticker}
        else:
            return {"status": "neagtive_quantity"}
    else:
        return {"status": "no_portfolio"}
    

def buySellStock(request):
    if request.method == "POST":
        
        ticker = literal_eval(request.body.decode('utf-8')).get("ticker")
        quantity = literal_eval(request.body.decode('utf-8')).get("quantity")
        username = literal_eval(request.body.decode('utf-8')).get("username")


#TODO remove
def getCurrStockInfo(request):
    ticker = request.GET.get("ticker")
    data = requests.get(f"https://api.twelvedata.com/quote?symbol={ticker}&apikey={APIkey}").json()
    print(data)
    return JsonResponse({"status": "success"})#, "data": data})
    #return JsonResponse(data)


def registerPage(request):
    mydata = Account.objects.filter(username="AdamStuart").values()
    if mydata:
        print(type(mydata))
    else:
        print("no data")
    return render(request, "register.html")
    

def registerUser(request):
    if request.method == "POST":
        
        username = literal_eval(request.body.decode('utf-8')).get("username")
        password = literal_eval(request.body.decode('utf-8')).get("password")

        #check for existing username
        check = Account.objects.filter(username=username).values()
        if check:
            return (JsonResponse({"status": "user_taken"}))

        salt = bcrypt.gensalt()
        hashed_password = bcrypt.hashpw(password.encode('utf-8'), salt)

        entry = Account(username=username, salt=salt, hashed_password=hashed_password)
        entry.save()

        print (type(password))
        return (JsonResponse({"status": "success"}))

def loginPage(request):
    return render(request, "login.html")

def loginUser(request):
    print("got to loginUser")
    if request.method == "POST":
        
        username = literal_eval(request.body.decode('utf-8')).get("username")
        password = literal_eval(request.body.decode('utf-8')).get("password")

        acc = Account.objects.filter(username=username).values()
        if acc:
            acc = acc[0] # get value from queryset
            stored_hash = acc.get("hashed_password")
            salt = acc.get("salt")
            check_hash = bcrypt.hashpw(password.encode('utf-8'), salt)
            #print("stored_hash: " + str(stored_hash))
            #print("check_hash: " + check_hash)
            if check_hash != stored_hash:
                return (JsonResponse({"status": "wrong_password"}))
            else: # hashes match password correct
                return (JsonResponse({"status": "success"}))
        else:
            return (JsonResponse({"status": "user_not_exist"}))

    