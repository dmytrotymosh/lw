from django import forms

from .model import Booking
from core.guest.model import Guest
from core.category.model import RoomCategory
from core.room.model import Room

class BookingForm(forms.Form):
  guest = forms.ModelChoiceField(
    queryset=Guest.objects.all(),
  )
  category = forms.ModelChoiceField(
    queryset=RoomCategory.objects.all(),
    required=False,
    empty_label='Будь-яка категорія',
  )
  room = forms.ModelChoiceField(
    queryset=Room.objects.none(),
    required=False,
  )
  start_date = forms.DateField(
    widget=forms.DateInput(
      attrs={
        'type': 'date'
      },
      format='%Y-%m-%d'
    )
  )
  end_date = forms.DateField(
    widget=forms.DateInput(
      attrs={
        'type': 'date'
      },
      format='%Y-%m-%d'
    )
  )
  status = forms.ChoiceField(
    choices=Booking.Status.choices,
    initial=Booking.Status.BOOKED,
  )