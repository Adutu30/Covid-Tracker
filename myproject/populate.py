from mongoengine import connect
from tracker.mongo_models import Country, CovidStats

# Conectare la MongoDB
connect(db="covid_tracker_db", host="localhost", port=27017)

# Șterge datele existente (opțional)
CovidStats.drop_collection()

# Datele de inserat
countries_data = [
    {
        "name": "România", 
        "code": "RO", 
        "continent": "Europa", 
        "population": 19000000, 
        "flag_url": "https://flagcdn.com/ro.svg", 
        "stats": {
            "cases": 3000000, 
            "deaths": 67000, 
            "recovered": 2900000, 
            "vaccinated": 16000000
        }
    },
    {
        "name": "Italia", 
        "code": "IT", 
        "continent": "Europa", 
        "population": 60000000, 
        "flag_url": "https://flagcdn.com/it.svg", 
        "stats": {
            "cases": 4500000, 
            "deaths": 130000, 
            "recovered": 4300000, 
            "vaccinated": 50000000
        }
    },
    {
        "name": "Franța", 
        "code": "FR", 
        "continent": "Europa", 
        "population": 67000000, 
        "flag_url": "https://flagcdn.com/fr.svg", 
        "stats": {
            "cases": 5000000, 
            "deaths": 120000, 
            "recovered": 4800000, 
            "vaccinated": 55000000
        }
    },
    {
        "name": "Spania", 
        "code": "ES", 
        "continent": "Europa", 
        "population": 47000000, 
        "flag_url": "https://flagcdn.com/es.svg", 
        "stats": {
            "cases": 4000000, 
            "deaths": 100000, 
            "recovered": 3900000, 
            "vaccinated": 42000000
        }
    },
    {
        "name": "Germania", 
        "code": "DE", 
        "continent": "Europa", 
        "population": 83000000, 
        "flag_url": "https://flagcdn.com/de.svg", 
        "stats": {
            "cases": 6000000, 
            "deaths": 110000, 
            "recovered": 5800000, 
            "vaccinated": 70000000
        }
    },
    {
        "name": "Statele Unite", 
        "code": "US", 
        "continent": "America de Nord", 
        "population": 331000000, 
        "flag_url": "https://flagcdn.com/us.svg", 
        "stats": {
            "cases": 34000000, 
            "deaths": 600000, 
            "recovered": 33000000, 
            "vaccinated": 280000000
        }
    },
    {
        "name": "Canada", 
        "code": "CA", 
        "continent": "America de Nord", 
        "population": 38000000, 
        "flag_url": "https://flagcdn.com/ca.svg", 
        "stats": {
            "cases": 1500000, 
            "deaths": 27000, 
            "recovered": 1450000, 
            "vaccinated": 30000000
        }
    },
    {
        "name": "Brazilia", 
        "code": "BR", 
        "continent": "America de Sud", 
        "population": 212000000, 
        "flag_url": "https://flagcdn.com/br.svg", 
        "stats": {
            "cases": 20000000, 
            "deaths": 550000, 
            "recovered": 19000000, 
            "vaccinated": 180000000
        }
    },
    {
        "name": "Regatul Unit", 
        "code": "GB", 
        "continent": "Europa", 
        "population": 67220000,
        "flag_url": "https://flagcdn.com/gb.svg",
        "stats": {
            "cases": 24000000,
            "deaths": 200000,
            "recovered": 23500000,
            "vaccinated": 53000000
        }
    },
    {
        "name": "Olanda", 
        "code": "NL", 
        "continent": "Europa", 
        "population": 17530000,
        "flag_url": "https://flagcdn.com/nl.svg",
        "stats": {
            "cases": 8500000,
            "deaths": 22000,
            "recovered": 8400000,
            "vaccinated": 15000000
        }
    },

    # Asia
    {
        "name": "Japonia", 
        "code": "JP", 
        "continent": "Asia", 
        "population": 125700000,
        "flag_url": "https://flagcdn.com/jp.svg",
        "stats": {
            "cases": 33000000,
            "deaths": 74000,
            "recovered": 32400000,
            "vaccinated": 104000000
        }
    },
    {
        "name": "Coreea de Sud", 
        "code": "KR", 
        "continent": "Asia", 
        "population": 51780000,
        "flag_url": "https://flagcdn.com/kr.svg",
        "stats": {
            "cases": 31000000,
            "deaths": 34000,
            "recovered": 30700000,
            "vaccinated": 45000000
        }
    },

    # Africa
    {
        "name": "Africa de Sud", 
        "code": "ZA", 
        "continent": "Africa", 
        "population": 59310000,
        "flag_url": "https://flagcdn.com/za.svg",
        "stats": {
            "cases": 4000000,
            "deaths": 102000,
            "recovered": 3900000,
            "vaccinated": 21000000
        }
    },
    {
        "name": "Egipt", 
        "code": "EG", 
        "continent": "Africa", 
        "population": 104300000,
        "flag_url": "https://flagcdn.com/eg.svg",
        "stats": {
            "cases": 515000,
            "deaths": 24700,
            "recovered": 442000,
            "vaccinated": 35000000
        }
    },

    # America de Sud
    {
        "name": "Argentina", 
        "code": "AR", 
        "continent": "America de Sud", 
        "population": 45810000,
        "flag_url": "https://flagcdn.com/ar.svg",
        "stats": {
            "cases": 9700000,
            "deaths": 130000,
            "recovered": 9500000,
            "vaccinated": 38000000
        }
    },
    {
        "name": "Chile", 
        "code": "CL", 
        "continent": "America de Sud", 
        "population": 19210000,
        "flag_url": "https://flagcdn.com/cl.svg",
        "stats": {
            "cases": 5000000,
            "deaths": 62000,
            "recovered": 4900000,
            "vaccinated": 16000000
        }
    },

    # Oceania
    {
        "name": "Australia", 
        "code": "AU", 
        "continent": "Oceania", 
        "population": 25790000,
        "flag_url": "https://flagcdn.com/au.svg",
        "stats": {
            "cases": 11000000,
            "deaths": 20000,
            "recovered": 10800000,
            "vaccinated": 22000000
        }
    },
    {
        "name": "Noua Zeelandă", 
        "code": "NZ", 
        "continent": "Oceania", 
        "population": 5120000,
        "flag_url": "https://flagcdn.com/nz.svg",
        "stats": {
            "cases": 2200000,
            "deaths": 2500,
            "recovered": 2150000,
            "vaccinated": 4200000
        }
    },

    # Orientul Mijlociu
    {
        "name": "Arabia Saudită", 
        "code": "SA", 
        "continent": "Asia", 
        "population": 35340000,
        "flag_url": "https://flagcdn.com/sa.svg",
        "stats": {
            "cases": 820000,
            "deaths": 9500,
            "recovered": 810000,
            "vaccinated": 28000000
        }
    },
    {
        "name": "Turcia", 
        "code": "TR", 
        "continent": "Asia", 
        "population": 84780000,
        "flag_url": "https://flagcdn.com/tr.svg",
        "stats": {
            "cases": 17000000,
            "deaths": 101000,
            "recovered": 16900000,
            "vaccinated": 57000000
        }
    },
]

# Salvare rapidă
for data in countries_data:
    country = Country(
        name=data["name"],
        code=data["code"],
        continent=data["continent"],
        population=data["population"],
        flag_url=data["flag_url"]
    )
    
    CovidStats(
        country=country,  # Embedded direct aici
        cases=data["stats"]["cases"],
        deaths=data["stats"]["deaths"],
        recovered=data["stats"]["recovered"],
        vaccinated=data["stats"]["vaccinated"]
    ).save()

print("✅ Date salvate în MongoDB!")