from django.db import models

from core.category.model import RoomCategory

class Room(models.Model):
	number = models.PositiveBigIntegerField(unique=True)
	category = models.ForeignKey(
		RoomCategory,
		on_delete=models.PROTECT
	)
	def __str__(self):
		return f'{self.number} ({self.category.name})'