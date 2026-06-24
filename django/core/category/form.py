from django import forms

class RoomCategoryForm(forms.Form):
  name = forms.CharField(max_length=20)
  price_per_day = forms.DecimalField()
  capacity = forms.IntegerField()