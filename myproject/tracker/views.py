from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import CovidStats

# Asigură-te că view-ul returnează exact această structură
@api_view(['GET'])
def country_list(request):
    stats = CovidStats.objects.all()
    data = [{
        "name": stat.country.name,
        "code": stat.country.code
    } for stat in stats]
    return Response(data)  # Important: folosește Response din rest_framework

@api_view(['GET'])
def country_stats(request, code):
    try:
        stat = CovidStats.objects.get(country__code=code.upper())
        return Response({
            "cases": stat.cases,
            "deaths": stat.deaths,
            "recovered": stat.recovered
        })
    except CovidStats.DoesNotExist:
        return Response({"error": "Country not found"}, status=404)