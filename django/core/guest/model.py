from django.db import models

class Guest(models.Model):
	name = models.CharField(max_length=64)
	surname = models.CharField(max_length=64)
	phone = models.CharField(max_length=20)
	email = models.EmailField(blank=True)
	passport_number = models.CharField(max_length=32)
	def __str__(self):
		return f'{self.name} {self.surname}'