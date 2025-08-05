from django.urls import path
from .views import country_list, country_stats

urlpatterns = [
    path('api/countries/', country_list),
    path('api/stats/<str:code>/', country_stats),
]