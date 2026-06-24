from django import forms

from core.category.model import RoomCategory

class RoomForm(forms.Form):
  number = forms.IntegerField()
  category = forms.ModelChoiceField(
    queryset=RoomCategory.objects.all(),
    label='Категорія'
  )