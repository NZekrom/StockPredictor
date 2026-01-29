from django.shortcuts import render
from django.contrib.auth.models import User
from ..models import Sector
from ..models import Industry
from ..models import Company
from ..models import WatchlistCompany
from ..models import Trade
from ..models import Note
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate, login as django_login
import json
from django.views.decorators.http import require_GET
from django.shortcuts import get_object_or_404
from django.db import transaction
from django.db.models import Prefetch

@csrf_exempt
def addCompany(request):
    if request.method != "POST":
        return JsonResponse({"message": "POST only"}, status=405)

    try:
        data = json.loads(request.body)

        company = Company.objects.create(
            name=data.get("name"),
            symbol=data.get("symbol"),
            isin=data.get("isin"),
            info=data.get("info"),
            price=data.get("price", 0),
            market_cap=data.get("market_cap", 0),
            volume=data.get("volume", 0),
            pe_ratio=data.get("pe_ratio", 0),
            eps=data.get("eps", 0),
            dividend_yield=data.get("dividend_yield", 0),
            is_active=data.get("is_active", True)
        )

        return JsonResponse({
            "success": True,
            "message": "Company added successfully",
            "company_id": company.id
        })

    except Exception as e:
        return JsonResponse({
            "success": False,
            "error": str(e)
        }, status=400)

@csrf_exempt
def fetchCompanies(request):
    if request.method != "GET":
        return JsonResponse({"message": "GET only"}, status=405)

    companies = Company.objects.values(
        "id",
        "name",
        "symbol",
        "price",
        "market_cap",
        "dividend_yield",
        "is_active"
    ).order_by("name")

    return JsonResponse({
        "success": True,
        "companies": list(companies)
    })

@csrf_exempt
def addCompanySectorIndustry(request):
    if request.method != "POST":
        return JsonResponse(
            {"success": False, "message": "POST only"},
            status=405
        )

    try:
        data = json.loads(request.body)

        company_id = data.get("com_id")
        sector_ids = data.get("sector_ids", [])
        industry_ids = data.get("industry_ids", [])

        if not company_id:
            return JsonResponse(
                {"success": False, "message": "Company ID is required"},
                status=400
            )

        with transaction.atomic():
            company = Company.objects.select_for_update().get(id=company_id)

            # --- SET sectors ---
            if isinstance(sector_ids, list):
                sectors = Sector.objects.filter(id__in=sector_ids)
                company.sectors.set(sectors)

            # --- SET industries ---
            if isinstance(industry_ids, list):
                industries = Industry.objects.filter(id__in=industry_ids)
                company.industries.set(industries)

            company.save()

        return JsonResponse({
            "success": True,
            "message": "Company sectors & industries updated successfully"
        })

    except Company.DoesNotExist:
        return JsonResponse(
            {"success": False, "message": "Company not found"},
            status=404
        )

    except Exception as e:
        return JsonResponse(
            {"success": False, "message": str(e)},
            status=500
        )
    

@csrf_exempt
def fetchCompanySectorsIndustriesAll(request, company_id):
    if request.method != "GET":
        return JsonResponse(
            {"success": False, "message": "GET only"},
            status=405
        )

    try:
        company = Company.objects.prefetch_related(
            "sectors", "industries"
        ).get(id=company_id)

        sectors = [
            {"id": s.id, "name": s.name}
            for s in company.sectors.all()
        ]

        industries = [
            {"id": i.id, "name": i.name}
            for i in company.industries.all()
        ]

        return JsonResponse({
            "success": True,
            "company_id": company.id,
            "sectors": sectors,
            "industries": industries
        })

    except Company.DoesNotExist:
        return JsonResponse(
            {"success": False, "message": "Company not found"},
            status=404
        )

@csrf_exempt
def fetchCompanySectorsIndustries(request, company_id):
    if request.method != "GET":
        return JsonResponse(
            {"success": False, "message": "GET only"},
            status=405
        )

    try:
        company = Company.objects.prefetch_related(
            "sectors", "industries"
        ).get(id=company_id)

        sector_ids = list(
            company.sectors.values_list("id", flat=True)
        )

        industry_ids = list(
            company.industries.values_list("id", flat=True)
        )

        return JsonResponse({
            "success": True,
            "company_id": company.id,
            "sector_ids": sector_ids,
            "industry_ids": industry_ids
        })

    except Company.DoesNotExist:
        return JsonResponse(
            {"success": False, "message": "Company not found"},
            status=404
        )

@csrf_exempt
def fetchCompanyList(request):
    if request.method != "POST":
        return JsonResponse({"message": "POST only"}, status=405)

    data = json.loads(request.body)

    sector_id = data.get("sector_id", 0)
    industry_id = data.get("industry_id", 0)
    com_name = data.get("com_name", "").strip()

    qs = Company.objects.all()

    if com_name:
        qs = qs.filter(name__icontains=com_name)

    if sector_id and int(sector_id) > 0:
        qs = qs.filter(sectors__id=sector_id)

    if industry_id and int(industry_id) > 0:
        qs = qs.filter(industries__id=industry_id)

    qs = qs.distinct().order_by("name")

    return JsonResponse({
        "success": True,
        "companies": list(qs.values(
            "id",
            "name",
            "symbol",
            "price",
            "market_cap",
            "dividend_yield",
            "is_active"
        ))
    })

def searchCompanies(request):
    q = request.GET.get("q", "")

    companies = Company.objects.filter(name__icontains=q)[:10]

    data = [
        {
            "value": c.id,
            "label": f"{c.name} ({c.symbol})"
        }
        for c in companies
    ]

    return JsonResponse(data, safe=False)

@require_GET
def fetchCompanyDetails(request, company_id):
    company = get_object_or_404(
        Company.objects.prefetch_related(
            'sectors',
            'industries',
            Prefetch(
                'notes',
                queryset=Note.objects.select_related(
                    'sector', 'industry'
                )
            )
        ),
        id=company_id
    )

    # -------------------------------
    # Company core data
    # -------------------------------
    company_data = {
        "id": company.id,
        "name": company.name,
        "symbol": company.symbol,
        "isin": company.isin,
        "info": company.info,
        "price": float(company.price),
        "market_cap": company.market_cap,
        "volume": company.volume,
        "pe_ratio": float(company.pe_ratio),
        "eps": float(company.eps),
        "dividend_yield": float(company.dividend_yield),
        "is_active": company.is_active,
        "created_at": company.created_at,
        "updated_at": company.updated_at,
    }

    # -------------------------------
    # Sectors
    # -------------------------------
    sectors = [
        {
            "id": s.id,
            "name": s.name,
            "info": s.info,
        }
        for s in company.sectors.all()
    ]

    # -------------------------------
    # Industries
    # -------------------------------
    industries = [
        {
            "id": i.id,
            "name": i.name,
            "info": i.info,
            "sector_id": i.sector_id,
        }
        for i in company.industries.all()
    ]

    # -------------------------------
    # Notes (company / sector / industry)
    # -------------------------------
    notes = [
        {
            "id": n.id,
            "note_type": n.note_type,
            "note_type_display": n.get_note_type_display(),
            "note": n.note,
            "date": n.date,
            "company_id": n.company_id,
            "sector": {
                "id": n.sector.id,
                "name": n.sector.name,
            } if n.sector else None,
            "industry": {
                "id": n.industry.id,
                "name": n.industry.name,
            } if n.industry else None,
            "created_at": n.created_at,
        }
        for n in company.notes.all()
    ]

    # -------------------------------
    # Watchlists (if logged in)
    # -------------------------------
    watchlists = []
    if request.user.is_authenticated:
        watchlists = [
            {
                "tab_id": wc.watchlist.id,
                "tab_name": wc.watchlist.name,
            }
            for wc in WatchlistCompany.objects.select_related("watchlist")
            .filter(company=company, watchlist__user=request.user)
        ]

    # -------------------------------
    # Trades (if logged in)
    # -------------------------------
    trades = []
    if request.user.is_authenticated:
        trades = [
            {
                "id": t.id,
                "trade_type": t.trade_type,
                "trade_date": t.trade_date,
                "price": float(t.price),
                "quantity": t.quantity,
            }
            for t in Trade.objects.filter(
                user=request.user,
                company_id=company.id
            )
        ]

    return JsonResponse({
        "success": True,
        "company": company_data,
        "sectors": sectors,
        "industries": industries,
        "notes": notes,
        "watchlists": watchlists,
        "trades": trades,
    })