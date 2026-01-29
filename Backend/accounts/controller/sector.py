from django.shortcuts import render
from django.contrib.auth.models import User
from ..models import Sector
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate, login as django_login
import json

@csrf_exempt
def addSector(request):
    if request.method != "POST":
        return JsonResponse(
            {"success": False, "message": "POST only"},
            status=405
        )

    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse(
            {"success": False, "message": "Invalid JSON"},
            status=400
        )

    name = data.get("name", "").strip()
    info = data.get("info", "").strip()

    if not name:
        return JsonResponse(
            {"success": False, "message": "Sector name is required"},
            status=400
        )

    # prevent duplicates (case-insensitive)
    if Sector.objects.filter(name__iexact=name).exists():
        return JsonResponse(
            {"success": False, "message": "Sector already exists"},
            status=409
        )

    sector = Sector.objects.create(
        name=name,
        info=info
    )

    return JsonResponse(
        {
            "success": True,
            "message": "Sector added successfully",
            "sector": {
                "id": sector.id,
                "name": sector.name,
                "info": sector.info,
            }
        },
        status=201
    )

def fetchSectors(request):
    if request.method != "GET":
        return JsonResponse(
            {"success": False, "message": "GET only"},
            status=405
        )

    sectors = Sector.objects.all().order_by("id")

    data = [
        {
            "id": sector.id,
            "name": sector.name,
            "info": sector.info
        }
        for sector in sectors
    ]

    return JsonResponse(
        {
            "success": True,
            "sectors": data
        },
        status=200
    )