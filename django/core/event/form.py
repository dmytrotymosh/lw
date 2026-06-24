from django import forms

from core.booking.model import Booking
from core.event.model import Event

class EventForm(forms.Form):
  booking = forms.ModelChoiceField(
    queryset=Booking.objects.all(),
  )
  direction = forms.ChoiceField(
    choices=Event.EventDirection.choices,
    widget=forms.RadioSelect,
  )