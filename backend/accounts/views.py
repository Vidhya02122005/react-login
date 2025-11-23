# accounts/views.py

from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from rest_framework import status
# Ensure you import the new AdminAllUsersSerializer (needs to be created/added to serializers.py)
from .serializers import UserSerializer, UserProfileSerializer, AdminAllUsersSerializer 
from .models import UserProfile

# ---------------- User Views ----------------

class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            # Create empty profile on registration
            UserProfile.objects.create(user=user)
            return Response({"message": "Registered successfully"})
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")

        if not email or not password:
            return Response({"error": "Email and password required"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            user_obj = User.objects.get(email=email)
            user = authenticate(username=user_obj.username, password=password)
        except User.DoesNotExist:
            return Response({"error": "Invalid email or password"}, status=status.HTTP_400_BAD_REQUEST)

        if user:
            # NOTE: You should ideally return a token here (like JWT) for proper authentication in React.
            return Response({
                "message": "Login successful",
                "user": {"id": user.id, "username": user.username, "email": user.email}
            })
        else:
            return Response({"error": "Invalid email or password"}, status=status.HTTP_400_BAD_REQUEST)


# ---------------- Admin Views ----------------

class AdminRegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get("username")
        email = request.data.get("email")
        password = request.data.get("password")

        if not username or not email or not password:
            return Response({"error": "All fields are required"}, status=status.HTTP_400_BAD_REQUEST)

        if User.objects.filter(username=username).exists():
            return Response({"error": "Username already exists"}, status=status.HTTP_400_BAD_REQUEST)

        if User.objects.filter(email=email).exists():
            return Response({"error": "Email already exists"}, status=status.HTTP_400_BAD_REQUEST)

        user = User.objects.create_superuser(username=username, email=email, password=password)
        # Create empty profile for admin user
        UserProfile.objects.create(user=user) 
        return Response({
            "message": "Admin registered successfully",
            "admin": {"id": user.id, "username": user.username, "email": user.email}
        })


class AdminLoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        if not username or not password:
            return Response({"error": "Username and password required"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            user = User.objects.get(username=username)
        except User.DoesNotExist:
            return Response({"error": "Invalid username or password"}, status=status.HTTP_400_BAD_REQUEST)

        if not user.is_superuser:
            return Response({"error": "Not an admin account"}, status=status.HTTP_403_FORBIDDEN)

        user_auth = authenticate(username=username, password=password)
        if user_auth:
            # NOTE: You should ideally return a token here (like JWT) for proper authentication in React.
            return Response({
                "message": "Admin login successful",
                "admin": {"id": user.id, "username": user.username, "email": user.email}
            })
        else:
            return Response({"error": "Invalid username or password"}, status=status.HTTP_400_BAD_REQUEST)


# ---------------- User Profile / Dashboard ----------------

class UserProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        # NOTE: This should handle the case where the profile doesn't exist 
        # (user registered but hasn't filled form)
        try:
            profile = UserProfile.objects.get(user=request.user)
        except UserProfile.DoesNotExist:
            # Return 200 with an empty/null object to signal frontend to show CREATE form
            return Response(None, status=status.HTTP_200_OK) 

        serializer = UserProfileSerializer(profile)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request):
        try:
            profile = UserProfile.objects.get(user=request.user)
        except UserProfile.DoesNotExist:
             # If profile doesn't exist, we should attempt to create it.
             # Using put() to create is non-standard; the frontend should use POST for creation 
             # and PUT for full replacement/update. For partial updates (as partial=True implies):
             return Response({"error": "Profile not found. Use POST for creation."}, status=status.HTTP_404_NOT_FOUND)

        serializer = UserProfileSerializer(profile, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Profile updated successfully", "profile": serializer.data})
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ---------------- Admin: View All Users (REPLACING AdminUserListView) ----------------

class AdminAllUsersView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        """
        Fetches all UserProfile and related User data for the admin table.
        """
        # Fetch all UserProfile objects, optimizing the query to include related User data
        profiles = UserProfile.objects.all().select_related('user')
        
        # Use the specific serializer designed to combine User and UserProfile data
        serializer = AdminAllUsersSerializer(profiles, many=True)
        
        return Response(serializer.data, status=status.HTTP_200_OK)