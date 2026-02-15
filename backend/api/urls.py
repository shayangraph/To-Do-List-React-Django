from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TaskViewSet, UserCreate
from rest_framework.authtoken.views import obtain_auth_token

router = DefaultRouter()
router.register(r'tasks', TaskViewSet, basename='task')

urlpatterns = [
    path('', include(router.urls)),
    path('register/', UserCreate.as_view(), name='register'),
    path('login/', obtain_auth_token, name='login'),
]
