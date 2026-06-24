from django import forms
from django.db.models import Count, F
from .models import Room, Guest, Event, RoomCategory, Booking
from django.contrib.auth.forms import UserCreationForm
from .models import User

class RegisterForm(UserCreationForm):
  class Meta:
    model = User
    fields = (
        "username",
        "email",
        "role",
        "password1",
        "password2",
    )