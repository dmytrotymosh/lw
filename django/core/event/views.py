from django.http import HttpRequest, HttpResponse, HttpResponseRedirect
from django.shortcuts import redirect, render, get_object_or_404
from django.contrib.auth.decorators import login_required

from .form import EventForm
from .model import Event

@login_required
def get_events(request: HttpRequest) -> HttpResponse:
	events = Event.objects.all()
	form = EventForm()
	if request.method == 'POST':
		form = EventForm(request.POST)
		if form.is_valid():
			Event.objects.create(
				booking=form.cleaned_data['booking'],
				direction=form.cleaned_data['direction'],
			)
			return redirect('/events/')
	else:
		form = EventForm()
	return render(request, 'events.html', {
		'form': form,
		'events': events,
	})

@login_required
def delete_event(request: HttpRequest, id: int) -> HttpResponseRedirect:
  if request.method == 'POST':
    room = Event.objects.get(id=id)
    room.delete()
  return redirect('/events/')