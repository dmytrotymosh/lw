from django.http import HttpRequest, HttpResponse, HttpResponseRedirect
from django.shortcuts import redirect, render, get_object_or_404
from django.contrib.auth.decorators import login_required

from .form import GuestForm
from .model import Guest

@login_required
def get_guests(request: HttpRequest) -> HttpResponse:
	guests = Guest.objects.all()
	if request.method == 'POST':
		form = GuestForm(request.POST)
		if form.is_valid():
			Guest.objects.create(
				name=form.cleaned_data['name'],
				surname=form.cleaned_data['surname'],
				phone=form.cleaned_data['phone'],
				email=form.cleaned_data['email'],
				passport_number=form.cleaned_data['passport_number'],
			)
			return redirect('/guests/')
	else:
		form = GuestForm()
	return render(request, 'guest/guests.html', {
		'form': form,
		'guests': guests,
	})

@login_required
def update_guest(request: HttpRequest, id: int) -> HttpResponse:
	guest = get_object_or_404(Guest, id=id)
	if request.method == 'GET':
		form = GuestForm(initial={
				'name': guest.name,
				'surname': guest.surname,
				'phone': guest.phone,
				'email': guest.email,
				'passport_number': guest.passport_number,
		})
	else:
		form = GuestForm(request.POST)
		if form.is_valid():
			guest.name = form.cleaned_data['name']
			guest.surname = form.cleaned_data['surname']
			guest.phone = form.cleaned_data['phone']
			guest.email = form.cleaned_data['email']
			guest.passport_number = form.cleaned_data['passport_number']
			guest.save()
			return redirect('/guests/')
	return render(request, 'guest/update_guest.html', {
		'form': form,
		'id': id
	})

@login_required
def delete_guest(request: HttpRequest, id: int) -> HttpResponseRedirect:
  if request.method == 'POST':
    room = Guest.objects.get(id=id)
    room.delete()
  return redirect('/guests/')