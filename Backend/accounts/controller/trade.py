from django.shortcuts import render
from django.contrib.auth.models import User
from ..models import Sector
from ..models import Industry
from ..models import Note
from ..models import Company
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate, login as django_login
import json
from django.db import transaction
from django.contrib.auth.decorators import login_required
from ..models import Trade
from django.db.models import Sum, F, Case, When, DecimalField

@csrf_exempt
@login_required
def addTradeHistroy(request):
    if request.method != "POST":
        return JsonResponse({"success": False, "message": "POST only"}, status=405)

    try:
        data = json.loads(request.body)

        Trade.objects.create(
            user=request.user,
            company_id=data.get("company_id"),
            trade_type=data.get("trade_type"),
            trade_date=data.get("trade_date"),
            price=data.get("price"),
            quantity=data.get("quantity"),
        )

        return JsonResponse({
            "success": True,
            "message": "Trade record added successfully"
        })

    except Exception as e:
        return JsonResponse({
            "success": False,
            "message": str(e)
        }, status=400)
    
@login_required
def fetchTradeSummary(request):
    user = request.user

    trades = (
        Trade.objects
        .filter(user=user)
        .values("company_id")
        .annotate(
            buy_qty=Sum(
                Case(
                    When(trade_type="buy", then=F("quantity")),
                    default=0,
                )
            ),
            buy_value=Sum(
                Case(
                    When(trade_type="buy", then=F("price") * F("quantity")),
                    default=0,
                    output_field=DecimalField()
                )
            ),
            sell_qty=Sum(
                Case(
                    When(trade_type="sell", then=F("quantity")),
                    default=0,
                )
            ),
            sell_value=Sum(
                Case(
                    When(trade_type="sell", then=F("price") * F("quantity")),
                    default=0,
                    output_field=DecimalField()
                )
            )
        )
    )

    result = []

    for t in trades:
        company = Company.objects.get(id=t["company_id"])

        holding_qty = (t["buy_qty"] or 0) - (t["sell_qty"] or 0)
        current_value = holding_qty * company.price
        pnl = (t["sell_value"] or 0) + current_value - (t["buy_value"] or 0)

        result.append({
            "company": company.name,
            "symbol": company.symbol,
            "current_price": float(company.price),
            "buy_value": float(t["buy_value"] or 0),
            "sell_value": float(t["sell_value"] or 0),
            "holding_qty": holding_qty,
            "pnl": float(pnl),
        })

    return JsonResponse(result, safe=False)