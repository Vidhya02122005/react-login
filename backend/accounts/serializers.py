# accounts/serializers.py
from django.contrib.auth.models import User
from rest_framework import serializers
from .models import UserProfile

# ---------------- User Registration Serializer ----------------

# Existing UserSerializer
class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ("id", "username", "email", "password")

    def create(self, validated_data):
        user = User(
            username=validated_data['username'],
            email=validated_data['email']
        )
        user.set_password(validated_data['password'])
        user.save()
        return user

# ---------------- User Biodata Serializer (Home.jsx) ----------------

# New UserProfileSerializer for dashboard (Modified to include fullName)
class UserProfileSerializer(serializers.ModelSerializer):
    # ADDED: Computes the full name from the User model for the React frontend
    fullName = serializers.SerializerMethodField(read_only=True)
    
    # Read-only fields fetched from the related User model
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.EmailField(source='user.email', read_only=True)

    class Meta:
        model = UserProfile
        # ADDED 'fullName' to the fields list
        fields = [
            'fullName', 'username', 'email', 'dob', 'phone_number',
            'college_name', 'department', 'mother_name', 'father_name', 'address'
        ]
        # Fields that can be updated by the user (everything except the computed/read-only fields)
        read_only_fields = ['username', 'email', 'fullName'] 
        
    def get_fullName(self, obj):
        """Combines first and last name from the associated User object."""
        return f"{obj.user.first_name} {obj.user.last_name}".strip()

# ---------------- Admin Dashboard Serializer ----------------

# ADDED: New serializer specifically for the AdminAllUsersView
class AdminAllUsersSerializer(serializers.ModelSerializer):
    # Grabs username and email from the related User model
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.EmailField(source='user.email', read_only=True)

    # Combines first_name and last_name for the table display
    fullName = serializers.SerializerMethodField(read_only=True)
    
    class Meta:
        model = UserProfile
        # Fields returned to the Admin Dashboard (React)
        # Note: This list may include more fields than your standard form, 
        # providing comprehensive data to the admin.
        fields = (
            'username', 'email', 'fullName', 
            'dob', 'occupation', 'address', # Assuming 'occupation' is added to your UserProfile model
            'college_name', 'department' 
        )
        
    def get_fullName(self, obj):
        """Returns the combined first and last name of the associated User."""
        return f"{obj.user.first_name} {obj.user.last_name}".strip()