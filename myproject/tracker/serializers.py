from rest_framework import serializers
from .models import CovidStats

class CountrySerializer(serializers.Serializer):
    name = serializers.CharField()
    code = serializers.CharField()
    continent = serializers.CharField()
    population = serializers.IntegerField()
    flag_url = serializers.URLField()

class CovidStatsSerializer(serializers.Serializer):
    country = CountrySerializer()
    cases = serializers.IntegerField()
    deaths = serializers.IntegerField()
    recovered = serializers.IntegerField()
    vaccinated = serializers.IntegerField()