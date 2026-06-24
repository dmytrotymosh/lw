from django.db import models

from core.guest.model import Guest
from core.room.model import Room

class Booking(models.Model):
	class Status(models.TextChoices):
		BOOKED = 'BOOKED', 'Заброньовано'
		CHECKED_IN = 'CHECKED_IN', 'Заїхав'
		CHECKED_OUT = 'CHECKED_OUT', 'Виїхав'
	room = models.ForeignKey(Room, on_delete=models.CASCADE)
	guest = models.ForeignKey(Guest, on_delete=models.RESTRICT)
	start_date = models.DateField()
	end_date = models.DateField()
	status = models.CharField(
		max_length=20,
		choices=Status.choices,
		default=Status.BOOKED
	)
	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)
	@property
	def title(self):
		return (
			f'{self.guest} | '
			f'№{self.room.number} | '
			f'{self.start_date:%d.%m.%Y}'
		)
	def __str__(self):
		return self.title