from mongoengine import Document, EmbeddedDocument, fields

class Country(EmbeddedDocument):  # EmbeddedDocument, nu Document!
    name = fields.StringField(required=True)
    code = fields.StringField(required=True, unique=True)
    continent = fields.StringField()
    population = fields.LongField()
    flag_url = fields.URLField()

class CovidStats(Document):
    country = fields.EmbeddedDocumentField(Country)  # Country este embedded direct aici
    cases = fields.LongField()
    deaths = fields.LongField()
    recovered = fields.LongField()
    vaccinated = fields.LongField()

    meta = {
        'collection': 'covid_stats',
        'indexes': ['country.code']  # Index pentru performanță
    }