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

@csrf_exempt
def addNote(request):
    if request.method != "POST":
        return JsonResponse({"success": False, "message": "POST only"}, status=405)

    try:
        data = json.loads(request.body)

        note = Note.objects.create(
            company_id=data.get("company_id") or None,
            sector_id=data.get("sector_id") or None,
            industry_id=data.get("industry_id") or None,
            note_type=int(data.get("note_type")),
            note=data.get("note"),
            date=data.get("date"),
        )

        return JsonResponse({
            "success": True,
            "message": "Note added successfully",
            "note_id": note.id
        })

    except Exception as e:
        return JsonResponse({
            "success": False,
            "message": str(e)
        }, status=400)

@csrf_exempt 
def fetchNotes(request):
    if request.method != "GET":
        return JsonResponse({"message": "GET only"}, status=405)
    
    notes = Note.objects.select_related('sector','industry','company').order_by('id')

    data = [
        {
            "id": i.id,
            "note_type": i.note_type,
            "note": i.note,
            "date": i.date,
            "sector_id": i.sector.id if i.sector else None,
            "sector_name": i.sector.name if i.sector else None,
            "industry_id": i.industry.id if i.industry else None,
            "industry_name": i.industry.name if i.industry else None,
            "company_id": i.company.id if i.company else None,
            "company_name": i.company.name if i.company else None,
            "note_type_display": i.get_note_type_display(),
        }
        for i in notes
    ]
    
    return JsonResponse({"success": True, "notes": data})