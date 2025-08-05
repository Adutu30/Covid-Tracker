from mongoengine import Document, EmbeddedDocument, fields

class Country(EmbeddedDocument):
    name = fields.StringField(required=True)
    code = fields.StringField(required=True, unique=True)
    continent = fields.StringField()
    population = fields.LongField()
    flag_url = fields.URLField()

class CovidStats(Document):
    country = fields.EmbeddedDocumentField(Country)
    cases = fields.LongField()
    deaths = fields.LongField()
    recovered = fields.LongField()
    vaccinated = fields.LongField()

    meta = {
        'collection': 'covid_stats',
        'indexes': ['country.code']
    }