from django.shortcuts import render
from django.contrib.auth.models import User
from ..models import WatchlistTab
from ..models import WatchlistCompany
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate, login as django_login
import json
from django.db import transaction

@csrf_exempt
def addTab(request):
    if request.method != "POST":
        return JsonResponse(
            {"success": False, "message": "POST only"},
            status=405
        )

    if not request.user.is_authenticated:
        return JsonResponse(
            {"success": False, "message": "Unauthorized"},
            status=401
        )

    try:
        data = json.loads(request.body)
        name = data.get("name", "").strip()

        if not name:
            return JsonResponse(
                {"success": False, "message": "Tab name is required"},
                status=400
            )

        # prevent duplicate tab names per user
        if WatchlistTab.objects.filter(user=request.user, name=name).exists():
            return JsonResponse(
                {"success": False, "message": "Tab already exists"}
            )

        tab = WatchlistTab.objects.create(
            user=request.user,
            name=name
        )

        return JsonResponse({
            "success": True,
            "tab": {
                "id": tab.id,
                "name": tab.name
            }
        })

    except Exception as e:
        return JsonResponse(
            {"success": False, "message": str(e)},
            status=500
        )

def fetchTabs(request):
    if not request.user.is_authenticated:
        return JsonResponse(
            {"success": False, "message": "Unauthorized"},
            status=401
        )

    tabs = WatchlistTab.objects.filter(user=request.user).values("id", "name")

    return JsonResponse({
        "success": True,
        "tabs": list(tabs)
    })

@csrf_exempt
def addCompanyToWatchlist(request):
    if request.method != "POST":
        return JsonResponse({"message": "POST only"}, status=405)

    try:
        data = json.loads(request.body)

        watchlist_id = data.get("watchlist_id")
        company_id = data.get("company_id")

        if not watchlist_id or not company_id:
            return JsonResponse({
                "success": False,
                "message": "watchlist_id and company_id required"
            }, status=400)

        WatchlistCompany.objects.get_or_create(
            watchlist_id=watchlist_id,
            company_id=company_id
        )

        return JsonResponse({
            "success": True,
            "message": "Company added to watchlist"
        })

    except Exception as e:
        return JsonResponse({
            "success": False,
            "message": str(e)
        }, status=400)

@csrf_exempt
def fetchWatchlistCompanies(request, tab_id):
    if request.method != "GET":
        return JsonResponse({"message": "GET only"}, status=405)

    companies = WatchlistCompany.objects.filter(
        watchlist_id=tab_id,
        watchlist__user=request.user
    ).select_related("company").values(
        "company__id",
        "company__name",
        "company__symbol",
        "company__price",
        "company__market_cap",
        "company__dividend_yield"
    )

    return JsonResponse({
        "success": True,
        "companies": [
            {
                "id": c["company__id"],
                "name": c["company__name"],
                "symbol": c["company__symbol"],
                "price": c["company__price"],
                "market_cap": c["company__market_cap"],
                "dividend_yield": c["company__dividend_yield"]
            }
            for c in companies
        ]
    })
