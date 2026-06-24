from django.db import models
from django.contrib.auth.models import AbstractUser

from .category.model import RoomCategory
from .room.model import Room
from .guest.model import Guest
from .booking.model import Booking
from .event.model import Event

class User(AbstractUser):
	class Role(models.TextChoices):
		ADMIN = 'ADMIN', 'Адміністратор'
		CONCIERGE = 'CONCIERGE', 'Консьєрж'
	email = models.EmailField(
		unique=True
	)
	role = models.CharField(
		max_length=20,
		choices=Role.choices,
		default=Role.CONCIERGE
	)