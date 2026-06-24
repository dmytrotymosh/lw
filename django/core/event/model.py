from django.db import models

from core.booking.model import Booking

class Event(models.Model):
	class EventDirection(models.TextChoices):
		IN = 'in', 'Зайшов'
		OUT = 'out', 'Вийшов'
	booking = models.ForeignKey(
		Booking,
		on_delete=models.CASCADE
	)
	direction = models.CharField(
		max_length=3,
		choices=EventDirection.choices,
		default=EventDirection.IN,
	)
	timestamp = models.DateTimeField(auto_now_add=True)