from django.db import models

# Create your models here.

class Portfolio(models.Model):
    account = models.OneToOneField('Account', on_delete=models.CASCADE, primary_key=True)
    portfolio = models.TextField(unique=False)
    cash = models.TextField(unique=False)

    #def __str__(self):
    #    return self.account.username

class Account(models.Model):
    username = models.CharField(max_length=100, primary_key=True)
    salt = models.BinaryField(max_length=100, unique=False)
    hashed_password = models.BinaryField(max_length=256, unique=False)