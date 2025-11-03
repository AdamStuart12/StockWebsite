from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"), # when root url execute "home" function in views
    path("viewStock", views.viewStock, name="viewStock"),
    path("getStockTimeseries", views.getStockTimeseries, name="getStockTimeseries"),
    path("portfolio", views.portfolio, name="portfolio"),
    path("stockList", views.stockList, name="stockList"),
    path("register", views.registerPage, name="registerPage"),
    path("registerUser", views.registerUser, name="registerUser"),
    path("login", views.loginPage, name="loginPage"),
    path("loginUser", views.loginUser, name="loginUser"),
    path("getPortfolioHistory", views.getPortfolioHistory, name="getPortfolioHistory"),
    path("getPortfolioTimeSeries", views.getPortfolioTimeSeries, name="getPortfolioTimeSeries"),
    path("getBuySellInfo", views.getBuySellInfo, name="getBuySellInfo"),
    path("getCurrStockInfo", views.getCurrStockInfo, name="getCurrStockInfo")
]