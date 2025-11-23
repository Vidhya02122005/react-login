from django.urls import path
from .views import RegisterView, LoginView, AdminRegisterView, AdminLoginView, UserProfileView

urlpatterns = [
    # User routes
    path('register/', RegisterView.as_view(), name='user-register'),
    path('login/', LoginView.as_view(), name='user-login'),
    path('profile/', UserProfileView.as_view(), name='user-profile'),  # GET & PUT for dashboard

    # Admin routes
    path('admin-register/', AdminRegisterView.as_view(), name='admin-register'),
    path('admin-login/', AdminLoginView.as_view(), name='admin-login'),
]
