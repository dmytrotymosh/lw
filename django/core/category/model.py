from django.db import models

class RoomCategory(models.Model):
	name = models.CharField(max_length=64)
	price_per_day = models.DecimalField(
		max_digits=10,
		decimal_places=2
	)
	capacity = models.PositiveIntegerField()
	def __str__(self):
		return self.name