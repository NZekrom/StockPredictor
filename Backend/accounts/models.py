from django.db import models
from django.contrib.auth.models import User
# Create your models here.

class UserDetails(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='details'
    )
    mobile = models.CharField(max_length=15, blank=True, null=True)
    privilege = models.CharField(max_length=50)

    class Meta:
        db_table = 'user_details'

    def __str__(self):
        return f"{self.user.username} - {self.privilege}"
    
class Sector(models.Model):
    name = models.CharField(max_length=255)
    info = models.TextField(blank=True, null=True)  # large text

    class Meta:
        db_table = 'sectors'

    def __str__(self):
        return self.name
    
class Industry(models.Model):
    name = models.CharField(max_length=255)
    info = models.TextField(blank=True, null=True)
    sector = models.ForeignKey(
        Sector,
        on_delete=models.CASCADE,
        related_name="industries"
    )

    class Meta:
        db_table = "industries"

    def __str__(self):
        return self.name
    


class Company(models.Model):
    # Basic info
    name = models.CharField(max_length=255)
    symbol = models.CharField(max_length=20, unique=True)
    isin = models.CharField(max_length=20, unique=True)
    info = models.TextField(blank=True, null=True)

    # Market data (latest snapshot)
    price = models.DecimalField(max_digits=15, decimal_places=2)
    market_cap = models.BigIntegerField()
    volume = models.BigIntegerField()

    # Fundamentals
    pe_ratio = models.DecimalField(max_digits=10, decimal_places=2)
    eps = models.DecimalField(max_digits=10, decimal_places=2)
    dividend_yield = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        help_text="Percentage"
    )

    # Status
    is_active = models.BooleanField(default=True)

    # Relations (MANY sectors & industries)
    sectors = models.ManyToManyField(
        'Sector',
        related_name='companies',
        blank=True
    )
    industries = models.ManyToManyField(
        'Industry',
        related_name='companies',
        blank=True
    )

    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'companies'
        indexes = [
            models.Index(fields=['symbol']),
            models.Index(fields=['isin']),
        ]

    def __str__(self):
        return f"{self.name} ({self.symbol})"
    

class Note(models.Model):
    NOTE_TYPE_CHOICES = (
        (1, 'Info'),
        (2, 'Investment & Funding'),
        (3, 'Buy Reason'),
    )

    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE,
        related_name='notes',
        null=True,
        blank=True
    )

    sector = models.ForeignKey(
        Sector,
        on_delete=models.SET_NULL,
        related_name='notes',
        null=True,
        blank=True
    )

    industry = models.ForeignKey(
        Industry,
        on_delete=models.SET_NULL,
        related_name='notes',
        null=True,
        blank=True
    )

    note_type = models.IntegerField(choices=NOTE_TYPE_CHOICES)
    note = models.TextField()
    date = models.DateField()

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'notes'
        ordering = ['-date']

    def __str__(self):
        return f"Note {self.id}"

class WatchlistTab(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='watchlist_tabs'
    )
    name = models.CharField(max_length=255)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'watchlist_tabs'
        unique_together = ('user', 'name')  # optional but recommended
        ordering = ['id']

    def __str__(self):
        return f"{self.user.username} - {self.name}"
    
class WatchlistCompany(models.Model):
    watchlist = models.ForeignKey(
        WatchlistTab,
        on_delete=models.CASCADE,
        related_name="watchlist_companies"
    )
    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE,
        related_name="company_watchlists"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "watchlist_companies"
        unique_together = ("watchlist", "company")

    def __str__(self):
        return f"{self.watchlist.name} → {self.company.name}"

class Trade(models.Model):
    TRADE_TYPE_CHOICES = (
        ("buy", "Buy"),
        ("sell", "Sell"),
    )

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    company_id = models.IntegerField()   # you already use company_id
    trade_type = models.CharField(max_length=10, choices=TRADE_TYPE_CHOICES)
    trade_date = models.DateField()
    price = models.DecimalField(max_digits=12, decimal_places=2)
    quantity = models.IntegerField()

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "trades"
        ordering = ["-trade_date"]

    def __str__(self):
        return f"{self.company_id} - {self.trade_type}"