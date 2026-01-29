from django.shortcuts import render
from django.contrib.auth.models import User
from .models import UserDetails
from django.db import transaction
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate, login as django_login

# Create your views here.

@csrf_exempt
def signup(request):
    if request.method != "POST":
        return JsonResponse({"error": "POST only"}, status=405)

    data = request.POST

    first_name = data.get("first_name")
    last_name = data.get("last_name")
    username = data.get("username")
    email = data.get("email")
    mobile = data.get("mobile")
    password = data.get("password")

    if not all([first_name, username, email, password]):
        return JsonResponse(
            {"error": "Required fields missing"},
            status=400
        )

    if User.objects.filter(username=username).exists():
        return JsonResponse({"error": "Username already exists"}, status=400)

    if User.objects.filter(email=email).exists():
        return JsonResponse({"error": "Email already exists"}, status=400)

    try:
        with transaction.atomic():
            # Create Django auth user
            user = User.objects.create_user(
                username=username,
                email=email,
                password=password,
                first_name=first_name,
                last_name=last_name or ""
            )

            # Create extended profile
            UserDetails.objects.create(
                user=user,
                mobile=mobile,
                privilege="user"
            )

        return JsonResponse({
            "success": True,
            "user_id": user.id
        })

    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)
    
@csrf_exempt
def login(request):
    if request.method != "POST":
        return JsonResponse({"error": "POST only"}, status=405)

    data = request.POST
    username = data.get("username")
    password = data.get("password")

    if not username or not password:
        return JsonResponse(
            {"message": "Username and password required"},
            status=400
        )

    user = authenticate(username=username, password=password)

    if user is None:
        return JsonResponse(
            {"message": "Invalid credentials"},
            status=401
        )
    
    django_login(request, user)

    return JsonResponse({
        "success": True,
        "user_id": user.id,
        "username": user.username,
        "email": user.email,
        "privilege": user.details.privilege if hasattr(user, "details") else None,
        "message": "Login Successful"
    })

def verifyPrivilege(request):
    if not request.user.is_authenticated:
        return JsonResponse(
            {"is_authenticated": False},
            status=401
        )

    try:
        user_details = UserDetails.objects.get(user=request.user)
    except UserDetails.DoesNotExist:
        return JsonResponse(
            {"is_authenticated": True, "privilege": None},
            status=403
        )

    return JsonResponse({
        "is_authenticated": True,
        "privilege": user_details.privilege
    })