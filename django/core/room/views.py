from django.http import HttpRequest, HttpResponse, HttpResponseRedirect
from django.shortcuts import redirect, render, get_object_or_404
from django.contrib.auth.decorators import login_required

from .form import RoomForm
from .model import Room

@login_required
def get_rooms(request: HttpRequest) -> HttpResponse:
	rooms = Room.objects.all()
	if request.method == 'POST':
		form = RoomForm(request.POST)
		if form.is_valid():
			room = Room(
				number=form.cleaned_data['number'],
				category=form.cleaned_data['category'],
			)
			room.save()
			form = RoomForm()
	else:
		form = RoomForm()
	return render(request, 'room/rooms.html', {
		'form': form,
		'rooms': rooms
	})

@login_required
def update_room(request: HttpRequest, id: int) -> HttpResponse:
	room = get_object_or_404(Room, id=id)
	if request.method == 'GET':
		form = RoomForm(initial={
			'number': room.number,
			'category': room.category,
		})
	else:
		form = RoomForm(request.POST)
		if form.is_valid():
			room.number = form.cleaned_data["number"]
			room.category = form.cleaned_data["category"]
			room.save()
			return redirect('/rooms/')
	return render(request, 'room/update_room.html', {
		'form': form,
		'id': id
	})

@login_required
def delete_room(request: HttpRequest, id: int) -> HttpResponseRedirect:
	if request.method == 'POST':
		room = Room.objects.get(id=id)
		room.delete()
	return redirect('/rooms/')