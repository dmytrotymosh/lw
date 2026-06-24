from django import forms

class GuestForm(forms.Form):
  name = forms.CharField(max_length=64)
  surname = forms.CharField(max_length=64)
  phone = forms.CharField(max_length=20)
  email = forms.EmailField(max_length=64)
  passport_number = forms.CharField(max_length=32)