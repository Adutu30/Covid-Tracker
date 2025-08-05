from django.contrib import admin
from django.urls import path, include  # Adaugă 'include'

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('tracker.urls')),  # Include toate rutele din tracker
]