from django.shortcuts import render
from django.contrib.auth.models import User
from ..models import Sector
from ..models import Industry
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate, login as django_login
import json

@csrf_exempt
def addIndustry(request):
    if request.method != "POST":
        return JsonResponse({"success": False, "message": "POST only"}, status=405)

    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({"success": False, "message": "Invalid JSON"}, status=400)

    name = data.get("name", "").strip()
    info = data.get("info", "").strip()
    sector_id = data.get("sector_id")

    if not name or not sector_id:
        return JsonResponse(
            {"success": False, "message": "Industry name and sector are required"},
            status=400
        )

    try:
        sector = Sector.objects.get(id=sector_id)
    except Sector.DoesNotExist:
        return JsonResponse(
            {"success": False, "message": "Invalid sector"},
            status=404
        )

    industry = Industry.objects.create(
        name=name,
        info=info,
        sector=sector
    )

    return JsonResponse({
        "success": True,
        "message": "Industry added successfully",
        "industry": {
            "id": industry.id,
            "name": industry.name,
            "info": industry.info,
            "sector_id": sector.id,
            "sector_name": sector.name
        }
    }, status=201)

def fetchIndustries(request, sector_id=None):
    industries = Industry.objects.select_related("sector").order_by("id")

    # filter only if sector_id is provided
    if sector_id is not None:
        industries = industries.filter(sector_id=sector_id)

    data = [
        {
            "id": i.id,
            "name": i.name,
            "info": i.info,
            "sector_id": i.sector.id,
            "sector_name": i.sector.name
        }
        for i in industries
    ]

    return JsonResponse({"success": True, "industries": data})

# def fetchIndustries(request):
#     industries = Industry.objects.select_related("sector").order_by("id")

#     data = [
#         {
#             "id": i.id,
#             "name": i.name,
#             "info": i.info,
#             "sector_id": i.sector.id,
#             "sector_name": i.sector.name
#         }
#         for i in industries
#     ]

#     return JsonResponse({"success": True, "industries": data})